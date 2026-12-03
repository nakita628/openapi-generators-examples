import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AccountIdSchema = Type.String({
  ref: 'AccountId',
  minLength: 1,
  maxLength: 40,
  description:
    'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
})

export type AccountId = Static<typeof AccountIdSchema>

export const ActiveOrHistoricCurrencyCode0Schema = Type.String({
  ref: 'ActiveOrHistoricCurrencyCode_0',
  pattern: '^[A-Z]{3,3}$',
  description:
    'Identification of the currency in which the account is held. \nUsage: Currency should only be used in case one and the same account number covers several currencies\nand the initiating party needs to identify which currency needs to be used for settlement on the account.',
})

export type ActiveOrHistoricCurrencyCode0 = Static<typeof ActiveOrHistoricCurrencyCode0Schema>

export const ActiveOrHistoricCurrencyCode1Schema = Type.String({
  ref: 'ActiveOrHistoricCurrencyCode_1',
  pattern: '^[A-Z]{3,3}$',
  description:
    'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
})

export type ActiveOrHistoricCurrencyCode1 = Static<typeof ActiveOrHistoricCurrencyCode1Schema>

export const AddressLineSchema = Type.String({
  ref: 'AddressLine',
  minLength: 1,
  maxLength: 70,
  description:
    'Information that locates and identifies a specific address for a transaction entry, that is presented in free format text.',
})

export type AddressLine = Static<typeof AddressLineSchema>

export const BeneficiaryIdSchema = Type.String({
  ref: 'BeneficiaryId',
  minLength: 1,
  maxLength: 40,
  description:
    'A unique and immutable identifier used to identify the beneficiary resource. This identifier has no meaning to the account owner.',
})

export type BeneficiaryId = Static<typeof BeneficiaryIdSchema>

export const BookingDateTimeSchema = Type.String({
  ref: 'BookingDateTime',
  format: 'date-time',
  description:
    "Date and time when a transaction entry is posted to an account on the account servicer's books.\nUsage: Booking date is the expected booking date, unless the status is booked, in which case it is the actual booking date.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
})

export type BookingDateTime = Static<typeof BookingDateTimeSchema>

export const BuildingNumberSchema = Type.String({
  ref: 'BuildingNumber',
  minLength: 1,
  maxLength: 16,
  description: 'Number that identifies the position of a building on a street.',
})

export type BuildingNumber = Static<typeof BuildingNumberSchema>

export const CountryCodeSchema = Type.String({
  ref: 'CountryCode',
  pattern: '^[A-Z]{2,2}$',
  description: 'Nation with its own government, occupying a particular territory.',
})

export type CountryCode = Static<typeof CountryCodeSchema>

export const CountrySubDivisionSchema = Type.String({
  ref: 'CountrySubDivision',
  minLength: 1,
  maxLength: 35,
  description: 'Identifies a subdivision of a country eg, state, region, county.',
})

export type CountrySubDivision = Static<typeof CountrySubDivisionSchema>

export const CreationDateTimeSchema = Type.String({
  ref: 'CreationDateTime',
  format: 'date-time',
  description:
    'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type CreationDateTime = Static<typeof CreationDateTimeSchema>

export const DateTimeSchema = Type.String({
  ref: 'DateTime',
  format: 'date-time',
  description:
    'Date and time associated with the date time type.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type DateTime = Static<typeof DateTimeSchema>

export const DebtorReferenceSchema = Type.String({
  ref: 'DebtorReference',
  minLength: 1,
  maxLength: 35,
  description:
    'A reference value provided by the PSU to the PISP while setting up the scheduled payment.',
})

export type DebtorReference = Static<typeof DebtorReferenceSchema>

export const Description0Schema = Type.String({
  ref: 'Description_0',
  minLength: 1,
  maxLength: 35,
  description: 'Specifies the description of the account type.',
})

export type Description0 = Static<typeof Description0Schema>

export const Description1Schema = Type.String({
  ref: 'Description_1',
  minLength: 1,
  maxLength: 128,
  description: 'Description that may be available for the statement fee.',
})

export type Description1 = Static<typeof Description1Schema>

export const Description2Schema = Type.String({
  ref: 'Description_2',
  minLength: 1,
  maxLength: 128,
  description: 'Description that may be available for the statement interest.',
})

export type Description2 = Static<typeof Description2Schema>

export const Description3Schema = Type.String({
  ref: 'Description_3',
  minLength: 1,
  maxLength: 350,
  description: 'Description to describe the purpose of the code',
})

export type Description3 = Static<typeof Description3Schema>

export const DirectDebitIdSchema = Type.String({
  ref: 'DirectDebitId',
  minLength: 1,
  maxLength: 40,
  description:
    'A unique and immutable identifier used to identify the direct debit resource. This identifier has no meaning to the account owner.',
})

export type DirectDebitId = Static<typeof DirectDebitIdSchema>

export const EmailAddressSchema = Type.String({
  ref: 'EmailAddress',
  minLength: 1,
  maxLength: 256,
  description: 'Address for electronic mail (e-mail).',
})

export type EmailAddress = Static<typeof EmailAddressSchema>

export const EndDateTimeSchema = Type.String({
  ref: 'EndDateTime',
  format: 'date-time',
  description:
    'Date and time at which the statement period ends.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type EndDateTime = Static<typeof EndDateTimeSchema>

export const FileSchema = Type.Object({}, { ref: 'File' })

export type File = Static<typeof FileSchema>

export const FinalPaymentDateTimeSchema = Type.String({
  ref: 'FinalPaymentDateTime',
  format: 'date-time',
  description:
    'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type FinalPaymentDateTime = Static<typeof FinalPaymentDateTimeSchema>

export const FirstPaymentDateTimeSchema = Type.String({
  ref: 'FirstPaymentDateTime',
  format: 'date-time',
  description:
    'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type FirstPaymentDateTime = Static<typeof FirstPaymentDateTimeSchema>

export const Frequency0Schema = Type.String({
  ref: 'Frequency_0',
  pattern:
    '^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
  description:
    'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED)\nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
})

export type Frequency0 = Static<typeof Frequency0Schema>

export const Frequency1Schema = Type.String({
  ref: 'Frequency_1',
  pattern:
    '^(NotKnown)$|^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
  description:
    'Individual Definitions:\nNotKnown - Not Known\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlDay - An interval specified in number of calendar days (02 to 31)\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-05 to -01, 01 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED)\nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December.\nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December.\nIndividual Patterns:\nNotKnown (ScheduleCode)\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlDay:NoOfDay (ScheduleCode + NoOfDay)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nNotKnown\nEvryDay\nEvryWorkgDay\nIntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1])\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(NotKnown)$|^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
})

export type Frequency1 = Static<typeof Frequency1Schema>

export const FullLegalNameSchema = Type.String({
  ref: 'FullLegalName',
  minLength: 1,
  maxLength: 350,
  description: 'Specifies a character string with a maximum length of 350 characters.',
})

export type FullLegalName = Static<typeof FullLegalNameSchema>

export const ISODateTimeSchema = Type.String({
  ref: 'ISODateTime',
  format: 'date-time',
  description:
    'All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type ISODateTime = Static<typeof ISODateTimeSchema>

export const Identification0Schema = Type.String({
  ref: 'Identification_0',
  minLength: 1,
  maxLength: 256,
  description:
    'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
})

export type Identification0 = Static<typeof Identification0Schema>

export const Identification1Schema = Type.String({
  ref: 'Identification_1',
  minLength: 1,
  maxLength: 35,
  description: 'Unique and unambiguous identification of the servicing institution.',
})

export type Identification1 = Static<typeof Identification1Schema>

export const Identification2Schema = Type.String({
  ref: 'Identification_2',
  minLength: 1,
  maxLength: 35,
  description:
    'Unique and unambiguous identification of a financial institution or a branch of a financial institution.',
})

export type Identification2 = Static<typeof Identification2Schema>

export const LastPaymentDateTimeSchema = Type.String({
  ref: 'LastPaymentDateTime',
  format: 'date-time',
  description:
    'The date on which the last (most recent) payment for a Standing Order schedule was made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type LastPaymentDateTime = Static<typeof LastPaymentDateTimeSchema>

export const LinksSchema = Type.Object(
  {
    First: Type.Optional(Type.String({ format: 'uri' })),
    Last: Type.Optional(Type.String({ format: 'uri' })),
    Next: Type.Optional(Type.String({ format: 'uri' })),
    Prev: Type.Optional(Type.String({ format: 'uri' })),
    Self: Type.String({ format: 'uri' }),
  },
  { ref: 'Links', additionalProperties: false, description: 'Links relevant to the payload' },
)

export type Links = Static<typeof LinksSchema>

export const MandateIdentificationSchema = Type.String({
  ref: 'MandateIdentification',
  minLength: 1,
  maxLength: 35,
  description:
    'Direct Debit reference. For AUDDIS service users provide Core Reference. For non AUDDIS service users provide Core reference if possible or last used reference.',
})

export type MandateIdentification = Static<typeof MandateIdentificationSchema>

export const MaturityDateSchema = Type.String({
  ref: 'MaturityDate',
  format: 'date-time',
  description:
    'Maturity date of the account.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type MaturityDate = Static<typeof MaturityDateSchema>

export const MetaSchema = Type.Object(
  {
    FirstAvailableDateTime: Type.Optional(ISODateTimeSchema),
    LastAvailableDateTime: Type.Optional(ISODateTimeSchema),
    TotalPages: Type.Optional(Type.Integer()),
  },
  { ref: 'Meta', additionalProperties: false, description: 'Meta Data relevant to the payload' },
)

export type Meta = Static<typeof MetaSchema>

export const ModelSchema = Type.Object({ id: Type.Optional(Type.Integer()) }, { ref: 'Model' })

export type Model = Static<typeof ModelSchema>

export const Name0Schema = Type.String({
  ref: 'Name_0',
  minLength: 1,
  maxLength: 350,
  description:
    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
})

export type Name0 = Static<typeof Name0Schema>

export const Name1Schema = Type.String({
  ref: 'Name_1',
  minLength: 1,
  maxLength: 140,
  description: 'Name by which an agent is known and which is usually used to identify that agent.',
})

export type Name1 = Static<typeof Name1Schema>

export const Name2Schema = Type.String({
  ref: 'Name_2',
  minLength: 1,
  maxLength: 70,
  description: 'Name of Service User.',
})

export type Name2 = Static<typeof Name2Schema>

export const Name3Schema = Type.String({
  ref: 'Name_3',
  minLength: 1,
  maxLength: 350,
  description: 'Name by which a party is known and which is usually used to identify that party.',
})

export type Name3 = Static<typeof Name3Schema>

export const Name4Schema = Type.String({
  ref: 'Name_4',
  minLength: 1,
  maxLength: 70,
  description: 'Long name associated with the code',
})

export type Name4 = Static<typeof Name4Schema>

export const NextPaymentDateTimeSchema = Type.String({
  ref: 'NextPaymentDateTime',
  format: 'date-time',
  description:
    'The date on which the next payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type NextPaymentDateTime = Static<typeof NextPaymentDateTimeSchema>

export const NicknameSchema = Type.String({
  ref: 'Nickname',
  minLength: 1,
  maxLength: 70,
  description:
    'The nickname of the account, assigned by the account owner in order to provide an additional means of identification of the account.',
})

export type Nickname = Static<typeof NicknameSchema>

export const NumberOfPaymentsSchema = Type.String({
  ref: 'NumberOfPayments',
  minLength: 1,
  maxLength: 35,
  description:
    'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
})

export type NumberOfPayments = Static<typeof NumberOfPaymentsSchema>

export const Number0Schema = Type.Integer({
  ref: 'Number_0',
  description:
    'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it�s part of a government scheme, or whether the rate may vary dependent on the applicant�s circumstances.',
})

export type Number0 = Static<typeof Number0Schema>

export const Number1Schema = Type.Integer({
  ref: 'Number_1',
  description:
    'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
})

export type Number1 = Static<typeof Number1Schema>

export const OBExternalAccountIdentification4CodeSchema = Type.String({
  ref: 'OBExternalAccountIdentification4Code',
  description:
    'Name of the identification scheme, in a coded form as published in an external list.',
})

export type OBExternalAccountIdentification4Code = Static<
  typeof OBExternalAccountIdentification4CodeSchema
>

export const SecondaryIdentificationSchema = Type.String({
  ref: 'SecondaryIdentification',
  minLength: 1,
  maxLength: 34,
  description:
    'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
})

export type SecondaryIdentification = Static<typeof SecondaryIdentificationSchema>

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
  {
    ref: 'OBExternalAccountSubType1Code',
    description: 'Specifies the sub type of account (product family group).',
  },
)

export type OBExternalAccountSubType1Code = Static<typeof OBExternalAccountSubType1CodeSchema>

export const OBExternalAccountType1CodeSchema = Type.Union(
  [Type.Literal('Business'), Type.Literal('Personal')],
  {
    ref: 'OBExternalAccountType1Code',
    description: 'Specifies the type of account (personal or business).',
  },
)

export type OBExternalAccountType1Code = Static<typeof OBExternalAccountType1CodeSchema>

export const OBExternalFinancialInstitutionIdentification4CodeSchema = Type.String({
  ref: 'OBExternalFinancialInstitutionIdentification4Code',
  description:
    'Name of the identification scheme, in a coded form as published in an external list.',
})

export type OBExternalFinancialInstitutionIdentification4Code = Static<
  typeof OBExternalFinancialInstitutionIdentification4CodeSchema
>

export const OBBranchAndFinancialInstitutionIdentification50Schema = Type.Object(
  {
    Identification: Identification1Schema,
    SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema,
  },
  {
    ref: 'OBBranchAndFinancialInstitutionIdentification5_0',
    description:
      'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.',
  },
)

export type OBBranchAndFinancialInstitutionIdentification50 = Static<
  typeof OBBranchAndFinancialInstitutionIdentification50Schema
>

export const OBAccountStatus1CodeSchema = Type.Union(
  [
    Type.Literal('Deleted'),
    Type.Literal('Disabled'),
    Type.Literal('Enabled'),
    Type.Literal('Pending'),
    Type.Literal('ProForma'),
  ],
  {
    ref: 'OBAccountStatus1Code',
    description: 'Specifies the status of account resource in code form.',
  },
)

export type OBAccountStatus1Code = Static<typeof OBAccountStatus1CodeSchema>

export const StatusUpdateDateTimeSchema = Type.String({
  ref: 'StatusUpdateDateTime',
  format: 'date-time',
  description:
    'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type StatusUpdateDateTime = Static<typeof StatusUpdateDateTimeSchema>

export const OBAccount4Schema = Type.Object(
  {
    Account: Type.Optional(
      Type.Array(
        Type.Object(
          {
            Identification: Identification0Schema,
            Name: Type.Optional(Name0Schema),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
          },
          { description: 'Provides the details to identify an account.' },
        ),
      ),
    ),
    AccountId: AccountIdSchema,
    AccountSubType: OBExternalAccountSubType1CodeSchema,
    AccountType: OBExternalAccountType1CodeSchema,
    Currency: ActiveOrHistoricCurrencyCode0Schema,
    Description: Type.Optional(Description0Schema),
    Nickname: Type.Optional(NicknameSchema),
    Servicer: Type.Optional(OBBranchAndFinancialInstitutionIdentification50Schema),
    Status: Type.Optional(OBAccountStatus1CodeSchema),
    StatusUpdateDateTime: Type.Optional(StatusUpdateDateTimeSchema),
  },
  {
    ref: 'OBAccount4',
    description:
      'Unambiguous identification of the account to which credit and debit entries are made.',
  },
)

export type OBAccount4 = Static<typeof OBAccount4Schema>

export const OBAccount4BasicSchema = Type.Object(
  {
    AccountId: AccountIdSchema,
    AccountSubType: OBExternalAccountSubType1CodeSchema,
    AccountType: OBExternalAccountType1CodeSchema,
    Currency: ActiveOrHistoricCurrencyCode0Schema,
    Description: Type.Optional(Description0Schema),
    Nickname: Type.Optional(NicknameSchema),
    Status: Type.Optional(OBAccountStatus1CodeSchema),
    StatusUpdateDateTime: Type.Optional(StatusUpdateDateTimeSchema),
  },
  {
    ref: 'OBAccount4Basic',
    description:
      'Unambiguous identification of the account to which credit and debit entries are made.',
  },
)

export type OBAccount4Basic = Static<typeof OBAccount4BasicSchema>

export const OBAccount4DetailSchema = Type.Object(
  {
    Account: Type.Array(
      Type.Object(
        {
          Identification: Identification0Schema,
          Name: Type.Optional(Name0Schema),
          SchemeName: OBExternalAccountIdentification4CodeSchema,
          SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
        },
        { description: 'Provides the details to identify an account.' },
      ),
    ),
    AccountId: AccountIdSchema,
    AccountSubType: OBExternalAccountSubType1CodeSchema,
    AccountType: OBExternalAccountType1CodeSchema,
    Currency: ActiveOrHistoricCurrencyCode0Schema,
    Description: Type.Optional(Description0Schema),
    Nickname: Type.Optional(NicknameSchema),
    Servicer: Type.Optional(OBBranchAndFinancialInstitutionIdentification50Schema),
    Status: Type.Optional(OBAccountStatus1CodeSchema),
    StatusUpdateDateTime: Type.Optional(StatusUpdateDateTimeSchema),
  },
  {
    ref: 'OBAccount4Detail',
    description:
      'Unambiguous identification of the account to which credit and debit entries are made.',
  },
)

export type OBAccount4Detail = Static<typeof OBAccount4DetailSchema>

export const OpeningDateSchema = Type.String({
  ref: 'OpeningDate',
  format: 'date-time',
  description:
    'Date on which the account and related basic services are effectively operational for the account owner.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type OpeningDate = Static<typeof OpeningDateSchema>

export const OBExternalSwitchStatusCodeSchema = Type.String({
  ref: 'OBExternalSwitchStatusCode',
  description: 'Specifies the switch status for the account, in a coded form.',
})

export type OBExternalSwitchStatusCode = Static<typeof OBExternalSwitchStatusCodeSchema>

export const OBAccount6Schema = Type.Object(
  {
    Account: Type.Optional(
      Type.Array(
        Type.Object(
          {
            Identification: Identification0Schema,
            Name: Type.Optional(Name0Schema),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
          },
          { description: 'Provides the details to identify an account.' },
        ),
      ),
    ),
    AccountId: AccountIdSchema,
    AccountSubType: Type.Optional(OBExternalAccountSubType1CodeSchema),
    AccountType: Type.Optional(OBExternalAccountType1CodeSchema),
    Currency: Type.Optional(ActiveOrHistoricCurrencyCode0Schema),
    Description: Type.Optional(Description0Schema),
    MaturityDate: Type.Optional(MaturityDateSchema),
    Nickname: Type.Optional(NicknameSchema),
    OpeningDate: Type.Optional(OpeningDateSchema),
    Servicer: Type.Optional(OBBranchAndFinancialInstitutionIdentification50Schema),
    Status: Type.Optional(OBAccountStatus1CodeSchema),
    StatusUpdateDateTime: Type.Optional(StatusUpdateDateTimeSchema),
    SwitchStatus: Type.Optional(OBExternalSwitchStatusCodeSchema),
  },
  {
    ref: 'OBAccount6',
    additionalProperties: false,
    description:
      'Unambiguous identification of the account to which credit and debit entries are made. The following fields are optional only for accounts that are switched:\n\n  * Data.Currency  \n  * Data.AccountType  \n  * Data.AccountSubType\n\nFor all other accounts, the fields must be populated by the ASPSP.',
  },
)

export type OBAccount6 = Static<typeof OBAccount6Schema>

export const OBAccount6BasicSchema = Type.Object(
  {
    AccountId: AccountIdSchema,
    AccountSubType: OBExternalAccountSubType1CodeSchema,
    AccountType: OBExternalAccountType1CodeSchema,
    Currency: ActiveOrHistoricCurrencyCode0Schema,
    Description: Type.Optional(Description0Schema),
    MaturityDate: Type.Optional(MaturityDateSchema),
    Nickname: Type.Optional(NicknameSchema),
    OpeningDate: Type.Optional(OpeningDateSchema),
    Status: Type.Optional(OBAccountStatus1CodeSchema),
    StatusUpdateDateTime: Type.Optional(StatusUpdateDateTimeSchema),
    SwitchStatus: Type.Optional(OBExternalSwitchStatusCodeSchema),
  },
  {
    ref: 'OBAccount6Basic',
    additionalProperties: false,
    description:
      'Unambiguous identification of the account to which credit and debit entries are made.',
  },
)

export type OBAccount6Basic = Static<typeof OBAccount6BasicSchema>

export const OBAccount6DetailSchema = Type.Object(
  {
    Account: Type.Array(
      Type.Object(
        {
          Identification: Identification0Schema,
          Name: Type.Optional(Name0Schema),
          SchemeName: OBExternalAccountIdentification4CodeSchema,
          SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
        },
        { description: 'Provides the details to identify an account.' },
      ),
    ),
    AccountId: AccountIdSchema,
    AccountSubType: OBExternalAccountSubType1CodeSchema,
    AccountType: OBExternalAccountType1CodeSchema,
    Currency: ActiveOrHistoricCurrencyCode0Schema,
    Description: Type.Optional(Description0Schema),
    MaturityDate: Type.Optional(MaturityDateSchema),
    Nickname: Type.Optional(NicknameSchema),
    OpeningDate: Type.Optional(OpeningDateSchema),
    Servicer: Type.Optional(OBBranchAndFinancialInstitutionIdentification50Schema),
    Status: Type.Optional(OBAccountStatus1CodeSchema),
    StatusUpdateDateTime: Type.Optional(StatusUpdateDateTimeSchema),
    SwitchStatus: Type.Optional(OBExternalSwitchStatusCodeSchema),
  },
  {
    ref: 'OBAccount6Detail',
    additionalProperties: false,
    description:
      'Unambiguous identification of the account to which credit and debit entries are made.',
  },
)

export type OBAccount6Detail = Static<typeof OBAccount6DetailSchema>

export const OBActiveCurrencyAndAmountSimpleTypeSchema = Type.String({
  ref: 'OBActiveCurrencyAndAmount_SimpleType',
  pattern: '^\\d{1,13}$|^\\d{1,13}\\.\\d{1,5}$',
  description:
    'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
})

export type OBActiveCurrencyAndAmountSimpleType = Static<
  typeof OBActiveCurrencyAndAmountSimpleTypeSchema
>

export const OBActiveOrHistoricCurrencyAndAmount0Schema = Type.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  {
    ref: 'OBActiveOrHistoricCurrencyAndAmount_0',
    description: 'The amount of the most recent direct debit collection.',
  },
)

export type OBActiveOrHistoricCurrencyAndAmount0 = Static<
  typeof OBActiveOrHistoricCurrencyAndAmount0Schema
>

export const OBActiveOrHistoricCurrencyAndAmount1Schema = Type.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  {
    ref: 'OBActiveOrHistoricCurrencyAndAmount_1',
    description:
      'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
  },
)

export type OBActiveOrHistoricCurrencyAndAmount1 = Static<
  typeof OBActiveOrHistoricCurrencyAndAmount1Schema
>

export const OBActiveOrHistoricCurrencyAndAmount10Schema = Type.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  {
    ref: 'OBActiveOrHistoricCurrencyAndAmount_10',
    description: 'Transaction charges to be paid by the charge bearer.',
  },
)

export type OBActiveOrHistoricCurrencyAndAmount10 = Static<
  typeof OBActiveOrHistoricCurrencyAndAmount10Schema
>

export const OBActiveOrHistoricCurrencyAndAmount11Schema = Type.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  {
    ref: 'OBActiveOrHistoricCurrencyAndAmount_11',
    description: 'The amount of the last (most recent) Standing Order instruction.',
  },
)

export type OBActiveOrHistoricCurrencyAndAmount11 = Static<
  typeof OBActiveOrHistoricCurrencyAndAmount11Schema
>

export const OBActiveOrHistoricCurrencyAndAmount2Schema = Type.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  {
    ref: 'OBActiveOrHistoricCurrencyAndAmount_2',
    description: 'The amount of the first Standing Order',
  },
)

export type OBActiveOrHistoricCurrencyAndAmount2 = Static<
  typeof OBActiveOrHistoricCurrencyAndAmount2Schema
>

export const OBActiveOrHistoricCurrencyAndAmount3Schema = Type.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  {
    ref: 'OBActiveOrHistoricCurrencyAndAmount_3',
    description: 'The amount of the next Standing Order.',
  },
)

export type OBActiveOrHistoricCurrencyAndAmount3 = Static<
  typeof OBActiveOrHistoricCurrencyAndAmount3Schema
>

export const OBActiveOrHistoricCurrencyAndAmount4Schema = Type.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  {
    ref: 'OBActiveOrHistoricCurrencyAndAmount_4',
    description: 'The amount of the final Standing Order',
  },
)

export type OBActiveOrHistoricCurrencyAndAmount4 = Static<
  typeof OBActiveOrHistoricCurrencyAndAmount4Schema
>

export const OBActiveOrHistoricCurrencyAndAmount5Schema = Type.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  {
    ref: 'OBActiveOrHistoricCurrencyAndAmount_5',
    description: 'Amount of money associated with the statement benefit type.',
  },
)

export type OBActiveOrHistoricCurrencyAndAmount5 = Static<
  typeof OBActiveOrHistoricCurrencyAndAmount5Schema
>

export const OBActiveOrHistoricCurrencyAndAmount6Schema = Type.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  {
    ref: 'OBActiveOrHistoricCurrencyAndAmount_6',
    description: 'Amount of money associated with the statement fee type.',
  },
)

export type OBActiveOrHistoricCurrencyAndAmount6 = Static<
  typeof OBActiveOrHistoricCurrencyAndAmount6Schema
>

export const OBActiveOrHistoricCurrencyAndAmount7Schema = Type.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  {
    ref: 'OBActiveOrHistoricCurrencyAndAmount_7',
    description: 'Amount of money associated with the statement interest amount type.',
  },
)

export type OBActiveOrHistoricCurrencyAndAmount7 = Static<
  typeof OBActiveOrHistoricCurrencyAndAmount7Schema
>

export const OBActiveOrHistoricCurrencyAndAmount8Schema = Type.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  {
    ref: 'OBActiveOrHistoricCurrencyAndAmount_8',
    description: 'Amount of money associated with the amount type.',
  },
)

export type OBActiveOrHistoricCurrencyAndAmount8 = Static<
  typeof OBActiveOrHistoricCurrencyAndAmount8Schema
>

export const OBActiveOrHistoricCurrencyAndAmount9Schema = Type.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  },
  {
    ref: 'OBActiveOrHistoricCurrencyAndAmount_9',
    description: 'Amount of money in the cash transaction entry.',
  },
)

export type OBActiveOrHistoricCurrencyAndAmount9 = Static<
  typeof OBActiveOrHistoricCurrencyAndAmount9Schema
>

export const OBAddressTypeCodeSchema = Type.Union(
  [
    Type.Literal('Business'),
    Type.Literal('Correspondence'),
    Type.Literal('DeliveryTo'),
    Type.Literal('MailTo'),
    Type.Literal('POBox'),
    Type.Literal('Postal'),
    Type.Literal('Residential'),
    Type.Literal('Statement'),
  ],
  { ref: 'OBAddressTypeCode', description: 'Identifies the nature of the postal address.' },
)

export type OBAddressTypeCode = Static<typeof OBAddressTypeCodeSchema>

export const OBBCAData1Schema = Type.Object(
  {
    CreditInterest: Type.Optional(
      Type.Object(
        {
          TierBandSet: Type.Array(
            Type.Object(
              {
                CalculationMethod: Type.Optional(
                  Type.Union([Type.Literal('Compound'), Type.Literal('SimpleInterest')], {
                    description: 'Methods of calculating interest',
                  }),
                ),
                Destination: Type.Union([Type.Literal('PayAway'), Type.Literal('SelfCredit')], {
                  description:
                    'Describes whether accrued interest is payable only to the BCA or to another bank account',
                }),
                Notes: Type.Optional(
                  Type.Array(
                    Type.String({
                      minLength: 1,
                      maxLength: 2000,
                      description: 'maxLength 2000 text',
                    }),
                    {
                      description:
                        'Optional additional notes to supplement the Tier Band Set details',
                    },
                  ),
                ),
                TierBand: Type.Array(
                  Type.Object(
                    {
                      AER: Type.String({
                        pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                        description:
                          'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \n\nRead more: Annual Equivalent Rate (AER) http://www.investopedia.com/terms/a/aer.asp#ixzz4gfR7IO1A',
                      }),
                      ApplicationFrequency: Type.Union(
                        [
                          Type.Literal('Daily'),
                          Type.Literal('HalfYearly'),
                          Type.Literal('Monthly'),
                          Type.Literal('Other'),
                          Type.Literal('Quarterly'),
                          Type.Literal('PerStatementDate'),
                          Type.Literal('Weekly'),
                          Type.Literal('Yearly'),
                        ],
                        {
                          description:
                            "How often is interest applied to the BCA for this tier/band i.e. how often the financial institution pays accumulated interest to the customer's BCA.",
                        },
                      ),
                      BankInterestRate: Type.Optional(
                        Type.String({
                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                          description: 'Bank Interest for the BCA product',
                        }),
                      ),
                      BankInterestRateType: Type.Optional(
                        Type.Union([Type.Literal('Gross'), Type.Literal('Other')], {
                          description:
                            'Interest rate types, other than AER, which financial institutions may use to describe the annual interest rate payable to the BCA.',
                        }),
                      ),
                      CalculationFrequency: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('Daily'),
                            Type.Literal('HalfYearly'),
                            Type.Literal('Monthly'),
                            Type.Literal('Other'),
                            Type.Literal('Quarterly'),
                            Type.Literal('PerStatementDate'),
                            Type.Literal('Weekly'),
                            Type.Literal('Yearly'),
                          ],
                          {
                            description: 'How often is credit interest calculated for the account.',
                          },
                        ),
                      ),
                      DepositInterestAppliedCoverage: Type.Optional(
                        Type.Union(
                          [Type.Literal('Banded'), Type.Literal('Tiered'), Type.Literal('Whole')],
                          { description: 'Amount on which Interest applied.' },
                        ),
                      ),
                      FixedVariableInterestRateType: Type.Union(
                        [Type.Literal('Fixed'), Type.Literal('Variable')],
                        { description: 'Type of interest rate, Fixed or Variable' },
                      ),
                      Identification: Type.Optional(
                        Type.String({
                          minLength: 1,
                          maxLength: 35,
                          description:
                            'Unique and unambiguous identification of a  Tier Band for a BCA.',
                        }),
                      ),
                      Notes: Type.Optional(
                        Type.Array(
                          Type.String({
                            minLength: 1,
                            maxLength: 2000,
                            description: 'maxLength 2000 text',
                          }),
                          {
                            description:
                              'Optional additional notes to supplement the Tier Band details',
                          },
                        ),
                      ),
                      OtherApplicationFrequency: Type.Optional(
                        Type.Object(
                          {
                            Code: Type.Optional(
                              Type.String({
                                pattern: '^\\w{0,4}$',
                                minLength: 0,
                                maxLength: 4,
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              }),
                            ),
                            Description: Type.String({
                              minLength: 1,
                              maxLength: 350,
                              description: 'Description to describe the purpose of the code',
                            }),
                            Name: Type.String({
                              minLength: 1,
                              maxLength: 70,
                              description: 'Long name associated with the code',
                            }),
                          },
                          {
                            additionalProperties: false,
                            description:
                              'Other application frequencies that are not available in the standard code list',
                          },
                        ),
                      ),
                      OtherBankInterestType: Type.Optional(
                        Type.Object(
                          {
                            Code: Type.Optional(
                              Type.String({
                                pattern: '^\\w{0,4}$',
                                minLength: 0,
                                maxLength: 4,
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              }),
                            ),
                            Description: Type.String({
                              minLength: 1,
                              maxLength: 350,
                              description: 'Description to describe the purpose of the code',
                            }),
                            Name: Type.String({
                              minLength: 1,
                              maxLength: 70,
                              description: 'Long name associated with the code',
                            }),
                          },
                          {
                            additionalProperties: false,
                            description:
                              'Other interest rate types which are not available in the standard code list',
                          },
                        ),
                      ),
                      OtherCalculationFrequency: Type.Optional(
                        Type.Object(
                          {
                            Code: Type.Optional(
                              Type.String({
                                pattern: '^\\w{0,4}$',
                                minLength: 0,
                                maxLength: 4,
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              }),
                            ),
                            Description: Type.String({
                              minLength: 1,
                              maxLength: 350,
                              description: 'Description to describe the purpose of the code',
                            }),
                            Name: Type.String({
                              minLength: 1,
                              maxLength: 70,
                              description: 'Long name associated with the code',
                            }),
                          },
                          {
                            additionalProperties: false,
                            description:
                              'Other calculation frequency which is not available in the standard code set.',
                          },
                        ),
                      ),
                      TierValueMaximum: Type.Optional(
                        Type.String({
                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                          description:
                            'Maximum deposit value for which the credit interest tier applies.',
                        }),
                      ),
                      TierValueMinimum: Type.String({
                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                        description:
                          'Minimum deposit value for which the credit interest tier applies.',
                      }),
                    },
                    { description: 'Tier Band Details' },
                  ),
                  { minItems: 1, description: 'Tier Band Details' },
                ),
                TierBandMethod: Type.Union(
                  [Type.Literal('Banded'), Type.Literal('Tiered'), Type.Literal('Whole')],
                  {
                    description:
                      'The methodology of how credit interest is paid/applied. It can be:-\n\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n\n3. Whole\nThe same interest rate is applied irrespective of the BCA balance',
                  },
                ),
              },
              {
                description:
                  'The group of tiers or bands for which credit interest can be applied.',
              },
            ),
            {
              minItems: 1,
              description: 'The group of tiers or bands for which credit interest can be applied.',
            },
          ),
        },
        {
          additionalProperties: false,
          description: 'Details about the interest that may be payable to the BCA account holders',
        },
      ),
    ),
    OtherFeesCharges: Type.Optional(
      Type.Array(
        Type.Object(
          {
            FeeChargeCap: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    CappingPeriod: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('Day'),
                          Type.Literal('Half Year'),
                          Type.Literal('Month'),
                          Type.Literal('Quarter'),
                          Type.Literal('Week'),
                          Type.Literal('Year'),
                        ],
                        {
                          description:
                            'Period e.g. day, week, month etc. for which the fee/charge is capped',
                        },
                      ),
                    ),
                    FeeCapAmount: Type.Optional(
                      Type.String({
                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                        description:
                          'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                      }),
                    ),
                    FeeCapOccurrence: Type.Optional(
                      Type.Number({
                        description:
                          'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                      }),
                    ),
                    FeeType: Type.Array(
                      Type.Union(
                        [
                          Type.Literal('Other'),
                          Type.Literal('ServiceCAccountFee'),
                          Type.Literal('ServiceCAccountFeeMonthly'),
                          Type.Literal('ServiceCAccountFeeQuarterly'),
                          Type.Literal('ServiceCFixedTariff'),
                          Type.Literal('ServiceCBusiDepAccBreakage'),
                          Type.Literal('ServiceCMinimumMonthlyFee'),
                          Type.Literal('ServiceCOther'),
                        ],
                        { description: 'Fee/charge type which is being capped' },
                      ),
                      { minItems: 1, description: 'Fee/charge type which is being capped' },
                    ),
                    MinMaxType: Type.Union([Type.Literal('Minimum'), Type.Literal('Maximum')], {
                      description: 'Min Max type',
                    }),
                    Notes: Type.Optional(
                      Type.Array(
                        Type.String({
                          minLength: 1,
                          maxLength: 2000,
                          description: 'maxLength 2000 text',
                        }),
                        { description: 'Free text for adding  extra details for fee charge cap' },
                      ),
                    ),
                    OtherFeeType: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            Code: Type.Optional(
                              Type.String({
                                pattern: '^\\w{0,4}$',
                                minLength: 0,
                                maxLength: 4,
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              }),
                            ),
                            Description: Type.String({
                              minLength: 1,
                              maxLength: 350,
                              description: 'Description to describe the purpose of the code',
                            }),
                            Name: Type.String({
                              minLength: 1,
                              maxLength: 70,
                              description: 'Long name associated with the code',
                            }),
                          },
                          {
                            description:
                              'Other fee type code which is not available in the standard code set',
                          },
                        ),
                        {
                          description:
                            'Other fee type code which is not available in the standard code set',
                        },
                      ),
                    ),
                  },
                  {
                    description:
                      'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                  },
                ),
                {
                  description:
                    'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                },
              ),
            ),
            FeeChargeDetail: Type.Array(
              Type.Object(
                {
                  ApplicationFrequency: Type.Union(
                    [
                      Type.Literal('OnClosing'),
                      Type.Literal('OnOpening'),
                      Type.Literal('ChargingPeriod'),
                      Type.Literal('Daily'),
                      Type.Literal('PerItem'),
                      Type.Literal('Monthly'),
                      Type.Literal('OnAnniversary'),
                      Type.Literal('Other'),
                      Type.Literal('PerHundredPounds'),
                      Type.Literal('PerHour'),
                      Type.Literal('PerOccurrence'),
                      Type.Literal('PerSheet'),
                      Type.Literal('PerTransaction'),
                      Type.Literal('PerTransactionAmount'),
                      Type.Literal('PerTransactionPercentage'),
                      Type.Literal('Quarterly'),
                      Type.Literal('SixMonthly'),
                      Type.Literal('StatementMonthly'),
                      Type.Literal('Weekly'),
                      Type.Literal('Yearly'),
                    ],
                    { description: 'How frequently the fee/charge is applied to the account' },
                  ),
                  CalculationFrequency: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('OnClosing'),
                        Type.Literal('OnOpening'),
                        Type.Literal('ChargingPeriod'),
                        Type.Literal('Daily'),
                        Type.Literal('PerItem'),
                        Type.Literal('Monthly'),
                        Type.Literal('OnAnniversary'),
                        Type.Literal('Other'),
                        Type.Literal('PerHundredPounds'),
                        Type.Literal('PerHour'),
                        Type.Literal('PerOccurrence'),
                        Type.Literal('PerSheet'),
                        Type.Literal('PerTransaction'),
                        Type.Literal('PerTransactionAmount'),
                        Type.Literal('PerTransactionPercentage'),
                        Type.Literal('Quarterly'),
                        Type.Literal('SixMonthly'),
                        Type.Literal('StatementMonthly'),
                        Type.Literal('Weekly'),
                        Type.Literal('Yearly'),
                      ],
                      { description: 'How frequently the fee/charge is calculated' },
                    ),
                  ),
                  FeeAmount: Type.Optional(
                    Type.String({
                      pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                      description:
                        'Fee Amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                    }),
                  ),
                  FeeApplicableRange: Type.Optional(
                    Type.Object(
                      {
                        MaximumAmount: Type.Optional(
                          Type.String({
                            pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                            description:
                              'Maximum Amount on which fee is applicable (where it is expressed as an amount)',
                          }),
                        ),
                        MaximumRate: Type.Optional(
                          Type.String({
                            pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                            description:
                              'Maximum rate on which fee/charge is applicable(where it is expressed as an rate)',
                          }),
                        ),
                        MinimumAmount: Type.Optional(
                          Type.String({
                            pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                            description:
                              'Minimum Amount on which fee/charge is applicable (where it is expressed as an amount)',
                          }),
                        ),
                        MinimumRate: Type.Optional(
                          Type.String({
                            pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                            description:
                              'Minimum rate on which fee/charge is applicable(where it is expressed as an rate)',
                          }),
                        ),
                      },
                      {
                        additionalProperties: false,
                        description: 'Range or amounts or rates for which the fee/charge applies',
                      },
                    ),
                  ),
                  FeeCategory: Type.Union([Type.Literal('Other'), Type.Literal('Servicing')], {
                    description: 'Categorisation of fees and charges into standard categories.',
                  }),
                  FeeChargeCap: Type.Optional(
                    Type.Array(
                      Type.Object(
                        {
                          CappingPeriod: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('Day'),
                                Type.Literal('Half Year'),
                                Type.Literal('Month'),
                                Type.Literal('Quarter'),
                                Type.Literal('Week'),
                                Type.Literal('Year'),
                              ],
                              {
                                description:
                                  'Period e.g. day, week, month etc. for which the fee/charge is capped',
                              },
                            ),
                          ),
                          FeeCapAmount: Type.Optional(
                            Type.String({
                              pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                              description:
                                'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                            }),
                          ),
                          FeeCapOccurrence: Type.Optional(
                            Type.Number({
                              description:
                                'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                            }),
                          ),
                          FeeType: Type.Array(
                            Type.Union(
                              [
                                Type.Literal('Other'),
                                Type.Literal('ServiceCAccountFee'),
                                Type.Literal('ServiceCAccountFeeMonthly'),
                                Type.Literal('ServiceCAccountFeeQuarterly'),
                                Type.Literal('ServiceCFixedTariff'),
                                Type.Literal('ServiceCBusiDepAccBreakage'),
                                Type.Literal('ServiceCMinimumMonthlyFee'),
                                Type.Literal('ServiceCOther'),
                              ],
                              { description: 'Fee/charge type which is being capped' },
                            ),
                            { minItems: 1, description: 'Fee/charge type which is being capped' },
                          ),
                          MinMaxType: Type.Union(
                            [Type.Literal('Minimum'), Type.Literal('Maximum')],
                            { description: 'Min Max type' },
                          ),
                          Notes: Type.Optional(
                            Type.Array(
                              Type.String({
                                minLength: 1,
                                maxLength: 2000,
                                description: 'maxLength 2000 text',
                              }),
                              {
                                description:
                                  'Free text for adding  extra details for fee charge cap',
                              },
                            ),
                          ),
                          OtherFeeType: Type.Optional(
                            Type.Array(
                              Type.Object(
                                {
                                  Code: Type.Optional(
                                    Type.String({
                                      pattern: '^\\w{0,4}$',
                                      minLength: 0,
                                      maxLength: 4,
                                      description:
                                        'The four letter Mnemonic used within an XML file to identify a code',
                                    }),
                                  ),
                                  Description: Type.String({
                                    minLength: 1,
                                    maxLength: 350,
                                    description: 'Description to describe the purpose of the code',
                                  }),
                                  Name: Type.String({
                                    minLength: 1,
                                    maxLength: 70,
                                    description: 'Long name associated with the code',
                                  }),
                                },
                                {
                                  description:
                                    'Other fee type code which is not available in the standard code set',
                                },
                              ),
                              {
                                description:
                                  'Other fee type code which is not available in the standard code set',
                              },
                            ),
                          ),
                        },
                        {
                          description:
                            'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                        },
                      ),
                      {
                        description:
                          'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                      },
                    ),
                  ),
                  FeeRate: Type.Optional(
                    Type.String({
                      pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                      description:
                        'Rate charged for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                    }),
                  ),
                  FeeRateType: Type.Optional(
                    Type.Union([Type.Literal('Gross'), Type.Literal('Other')], {
                      description:
                        'Rate type for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                    }),
                  ),
                  FeeType: Type.Union(
                    [
                      Type.Literal('Other'),
                      Type.Literal('ServiceCAccountFee'),
                      Type.Literal('ServiceCAccountFeeMonthly'),
                      Type.Literal('ServiceCAccountFeeQuarterly'),
                      Type.Literal('ServiceCFixedTariff'),
                      Type.Literal('ServiceCBusiDepAccBreakage'),
                      Type.Literal('ServiceCMinimumMonthlyFee'),
                      Type.Literal('ServiceCOther'),
                    ],
                    { description: 'Fee/Charge Type' },
                  ),
                  NegotiableIndicator: Type.Optional(
                    Type.Boolean({
                      description:
                        'Fee/charge which is usually negotiable rather than a fixed amount',
                    }),
                  ),
                  Notes: Type.Optional(
                    Type.Array(
                      Type.String({
                        minLength: 1,
                        maxLength: 2000,
                        description: 'maxLength 2000 text',
                      }),
                      {
                        description:
                          'Optional additional notes to supplement the fee/charge details.',
                      },
                    ),
                  ),
                  OtherApplicationFrequency: Type.Optional(
                    Type.Object(
                      {
                        Code: Type.Optional(
                          Type.String({
                            pattern: '^\\w{0,4}$',
                            minLength: 0,
                            maxLength: 4,
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          }),
                        ),
                        Description: Type.String({
                          minLength: 1,
                          maxLength: 350,
                          description: 'Description to describe the purpose of the code',
                        }),
                        Name: Type.String({
                          minLength: 1,
                          maxLength: 70,
                          description: 'Long name associated with the code',
                        }),
                      },
                      {
                        additionalProperties: false,
                        description:
                          'Other application frequencies not covered in the standard code list',
                      },
                    ),
                  ),
                  OtherCalculationFrequency: Type.Optional(
                    Type.Object(
                      {
                        Code: Type.Optional(
                          Type.String({
                            pattern: '^\\w{0,4}$',
                            minLength: 0,
                            maxLength: 4,
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          }),
                        ),
                        Description: Type.String({
                          minLength: 1,
                          maxLength: 350,
                          description: 'Description to describe the purpose of the code',
                        }),
                        Name: Type.String({
                          minLength: 1,
                          maxLength: 70,
                          description: 'Long name associated with the code',
                        }),
                      },
                      {
                        additionalProperties: false,
                        description:
                          'Other calculation frequency which is not available in standard code set.',
                      },
                    ),
                  ),
                  OtherFeeCategoryType: Type.Optional(
                    Type.Object(
                      {
                        Code: Type.Optional(
                          Type.String({
                            pattern: '^\\w{0,4}$',
                            minLength: 0,
                            maxLength: 4,
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          }),
                        ),
                        Description: Type.String({
                          minLength: 1,
                          maxLength: 350,
                          description: 'Description to describe the purpose of the code',
                        }),
                        Name: Type.String({
                          minLength: 1,
                          maxLength: 70,
                          description: 'Long name associated with the code',
                        }),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                  OtherFeeRateType: Type.Optional(
                    Type.Object(
                      {
                        Code: Type.Optional(
                          Type.String({
                            pattern: '^\\w{0,4}$',
                            minLength: 0,
                            maxLength: 4,
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          }),
                        ),
                        Description: Type.String({
                          minLength: 1,
                          maxLength: 350,
                          description: 'Description to describe the purpose of the code',
                        }),
                        Name: Type.String({
                          minLength: 1,
                          maxLength: 70,
                          description: 'Long name associated with the code',
                        }),
                      },
                      {
                        additionalProperties: false,
                        description:
                          'Other fee rate type which is not available in the standard code set',
                      },
                    ),
                  ),
                  OtherFeeType: Type.Optional(
                    Type.Object(
                      {
                        Code: Type.Optional(
                          Type.String({
                            pattern: '^\\w{0,4}$',
                            minLength: 0,
                            maxLength: 4,
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          }),
                        ),
                        Description: Type.String({
                          minLength: 1,
                          maxLength: 350,
                          description: 'Description to describe the purpose of the code',
                        }),
                        FeeCategory: Type.Union(
                          [Type.Literal('Other'), Type.Literal('Servicing')],
                          {
                            description:
                              'Categorisation of fees and charges into standard categories.',
                          },
                        ),
                        Name: Type.String({
                          minLength: 1,
                          maxLength: 70,
                          description: 'Long name associated with the code',
                        }),
                      },
                      {
                        additionalProperties: false,
                        description:
                          'Other Fee/charge type which is not available in the standard code set',
                      },
                    ),
                  ),
                },
                { description: 'Other fees/charges details' },
              ),
              { minItems: 1, description: 'Other fees/charges details' },
            ),
            OtherTariffType: Type.Optional(
              Type.Object(
                {
                  Code: Type.Optional(
                    Type.String({
                      pattern: '^\\w{0,4}$',
                      minLength: 0,
                      maxLength: 4,
                      description:
                        'The four letter Mnemonic used within an XML file to identify a code',
                    }),
                  ),
                  Description: Type.String({
                    minLength: 1,
                    maxLength: 350,
                    description: 'Description to describe the purpose of the code',
                  }),
                  Name: Type.String({
                    minLength: 1,
                    maxLength: 70,
                    description: 'Long name associated with the code',
                  }),
                },
                {
                  additionalProperties: false,
                  description: 'Other tariff type which is not in the standard list.',
                },
              ),
            ),
            TariffName: Type.Optional(
              Type.String({ minLength: 1, maxLength: 350, description: 'Name of the tariff' }),
            ),
            TariffType: Type.Optional(
              Type.Union(
                [Type.Literal('Electronic'), Type.Literal('Mixed'), Type.Literal('Other')],
                { description: 'TariffType which defines the fee and charges.' },
              ),
            ),
          },
          {
            description:
              'Contains details of fees and charges which are not associated with either Overdraft or features/benefits',
          },
        ),
        {
          description:
            'Contains details of fees and charges which are not associated with either Overdraft or features/benefits',
        },
      ),
    ),
    Overdraft: Type.Optional(
      Type.Object(
        {
          Notes: Type.Optional(
            Type.Array(
              Type.String({ minLength: 1, maxLength: 2000, description: 'maxLength 2000 text' }),
              { description: 'Associated Notes about the overdraft rates' },
            ),
          ),
          OverdraftTierBandSet: Type.Array(
            Type.Object(
              {
                AuthorisedIndicator: Type.Optional(
                  Type.Boolean({
                    description: 'Indicates if the Overdraft is authorised (Y) or unauthorised (N)',
                  }),
                ),
                BufferAmount: Type.Optional(
                  Type.String({
                    pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                    description:
                      'When a customer exceeds their credit limit, a financial institution will not charge the customer unauthorised overdraft charges if they do not exceed by more than the buffer amount. Note: Authorised overdraft charges may still apply.',
                  }),
                ),
                Identification: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 35,
                    description:
                      'Unique and unambiguous identification of a  Tier Band for a overdraft product.',
                  }),
                ),
                Notes: Type.Optional(
                  Type.Array(
                    Type.String({
                      minLength: 1,
                      maxLength: 2000,
                      description: 'maxLength 2000 text',
                    }),
                    {
                      description:
                        'Optional additional notes to supplement the overdraft Tier Band Set details',
                    },
                  ),
                ),
                OverdraftFeesCharges: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        OverdraftFeeChargeCap: Type.Optional(
                          Type.Array(
                            Type.Object(
                              {
                                CappingPeriod: Type.Optional(
                                  Type.Union(
                                    [
                                      Type.Literal('Day'),
                                      Type.Literal('Half Year'),
                                      Type.Literal('Month'),
                                      Type.Literal('Quarter'),
                                      Type.Literal('Week'),
                                      Type.Literal('Year'),
                                    ],
                                    {
                                      description:
                                        'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                    },
                                  ),
                                ),
                                FeeCapAmount: Type.Optional(
                                  Type.String({
                                    pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                    description: 'Cap amount charged for a fee/charge',
                                  }),
                                ),
                                FeeCapOccurrence: Type.Optional(
                                  Type.Number({
                                    description:
                                      'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                  }),
                                ),
                                FeeType: Type.Array(
                                  Type.Union(
                                    [
                                      Type.Literal('ArrangedOverdraft'),
                                      Type.Literal('AnnualReview'),
                                      Type.Literal('EmergencyBorrowing'),
                                      Type.Literal('BorrowingItem'),
                                      Type.Literal('OverdraftRenewal'),
                                      Type.Literal('OverdraftSetup'),
                                      Type.Literal('Surcharge'),
                                      Type.Literal('TempOverdraft'),
                                      Type.Literal('UnauthorisedBorrowing'),
                                      Type.Literal('UnauthorisedPaidTrans'),
                                      Type.Literal('Other'),
                                      Type.Literal('UnauthorisedUnpaidTrans'),
                                    ],
                                    { description: 'Overdraft fee type' },
                                  ),
                                  {
                                    minItems: 1,
                                    description: 'Fee/charge type which is being capped',
                                  },
                                ),
                                MinMaxType: Type.Union(
                                  [Type.Literal('Minimum'), Type.Literal('Maximum')],
                                  { description: 'Min Max type' },
                                ),
                                Notes: Type.Optional(
                                  Type.Array(
                                    Type.String({
                                      minLength: 1,
                                      maxLength: 2000,
                                      description: 'maxLength 2000 text',
                                    }),
                                    { description: 'Notes related to Overdraft fee charge cap' },
                                  ),
                                ),
                                OtherFeeType: Type.Optional(
                                  Type.Array(
                                    Type.Object(
                                      {
                                        Code: Type.Optional(
                                          Type.String({
                                            pattern: '^\\w{0,4}$',
                                            minLength: 0,
                                            maxLength: 4,
                                            description:
                                              'The four letter Mnemonic used within an XML file to identify a code',
                                          }),
                                        ),
                                        Description: Type.String({
                                          minLength: 1,
                                          maxLength: 350,
                                          description:
                                            'Description to describe the purpose of the code',
                                        }),
                                        Name: Type.String({
                                          minLength: 1,
                                          maxLength: 70,
                                          description: 'Long name associated with the code',
                                        }),
                                      },
                                      {
                                        description:
                                          'Other fee type code which is not available in the standard code set',
                                      },
                                    ),
                                    {
                                      description:
                                        'Other fee type code which is not available in the standard code set',
                                    },
                                  ),
                                ),
                              },
                              {
                                description:
                                  'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                              },
                            ),
                            {
                              description:
                                'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                            },
                          ),
                        ),
                        OverdraftFeeChargeDetail: Type.Array(
                          Type.Object(
                            {
                              ApplicationFrequency: Type.Union(
                                [
                                  Type.Literal('OnClosing'),
                                  Type.Literal('OnOpening'),
                                  Type.Literal('ChargingPeriod'),
                                  Type.Literal('Daily'),
                                  Type.Literal('PerItem'),
                                  Type.Literal('Monthly'),
                                  Type.Literal('OnAnniversary'),
                                  Type.Literal('Other'),
                                  Type.Literal('PerHundredPounds'),
                                  Type.Literal('PerHour'),
                                  Type.Literal('PerOccurrence'),
                                  Type.Literal('PerSheet'),
                                  Type.Literal('PerTransaction'),
                                  Type.Literal('PerTransactionAmount'),
                                  Type.Literal('PerTransactionPercentage'),
                                  Type.Literal('Quarterly'),
                                  Type.Literal('SixMonthly'),
                                  Type.Literal('StatementMonthly'),
                                  Type.Literal('Weekly'),
                                  Type.Literal('Yearly'),
                                ],
                                {
                                  description:
                                    'Frequency at which the overdraft charge is applied to the account',
                                },
                              ),
                              CalculationFrequency: Type.Optional(
                                Type.Union(
                                  [
                                    Type.Literal('OnClosing'),
                                    Type.Literal('OnOpening'),
                                    Type.Literal('ChargingPeriod'),
                                    Type.Literal('Daily'),
                                    Type.Literal('PerItem'),
                                    Type.Literal('Monthly'),
                                    Type.Literal('OnAnniversary'),
                                    Type.Literal('Other'),
                                    Type.Literal('PerHundredPounds'),
                                    Type.Literal('PerHour'),
                                    Type.Literal('PerOccurrence'),
                                    Type.Literal('PerSheet'),
                                    Type.Literal('PerTransaction'),
                                    Type.Literal('PerTransactionAmount'),
                                    Type.Literal('PerTransactionPercentage'),
                                    Type.Literal('Quarterly'),
                                    Type.Literal('SixMonthly'),
                                    Type.Literal('StatementMonthly'),
                                    Type.Literal('Weekly'),
                                    Type.Literal('Yearly'),
                                  ],
                                  {
                                    description:
                                      'How often is the overdraft fee/charge calculated for the account.',
                                  },
                                ),
                              ),
                              FeeAmount: Type.Optional(
                                Type.String({
                                  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                  description:
                                    'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                                }),
                              ),
                              FeeRate: Type.Optional(
                                Type.String({
                                  pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                  description:
                                    'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                }),
                              ),
                              FeeRateType: Type.Optional(
                                Type.Union([Type.Literal('Gross'), Type.Literal('Other')], {
                                  description:
                                    'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                }),
                              ),
                              FeeType: Type.Union(
                                [
                                  Type.Literal('ArrangedOverdraft'),
                                  Type.Literal('AnnualReview'),
                                  Type.Literal('EmergencyBorrowing'),
                                  Type.Literal('BorrowingItem'),
                                  Type.Literal('OverdraftRenewal'),
                                  Type.Literal('OverdraftSetup'),
                                  Type.Literal('Surcharge'),
                                  Type.Literal('TempOverdraft'),
                                  Type.Literal('UnauthorisedBorrowing'),
                                  Type.Literal('UnauthorisedPaidTrans'),
                                  Type.Literal('Other'),
                                  Type.Literal('UnauthorisedUnpaidTrans'),
                                ],
                                { description: 'Overdraft fee type' },
                              ),
                              IncrementalBorrowingAmount: Type.Optional(
                                Type.String({
                                  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                  description:
                                    'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                                }),
                              ),
                              NegotiableIndicator: Type.Optional(
                                Type.Boolean({
                                  description: 'Indicates whether fee and charges are negotiable',
                                }),
                              ),
                              Notes: Type.Optional(
                                Type.Array(
                                  Type.String({
                                    minLength: 1,
                                    maxLength: 2000,
                                    description: 'maxLength 2000 text',
                                  }),
                                  {
                                    description:
                                      'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                  },
                                ),
                              ),
                              OtherApplicationFrequency: Type.Optional(
                                Type.Object(
                                  {
                                    Code: Type.Optional(
                                      Type.String({
                                        pattern: '^\\w{0,4}$',
                                        minLength: 0,
                                        maxLength: 4,
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Description: Type.String({
                                      minLength: 1,
                                      maxLength: 350,
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                    Name: Type.String({
                                      minLength: 1,
                                      maxLength: 70,
                                      description: 'Long name associated with the code',
                                    }),
                                  },
                                  {
                                    additionalProperties: false,
                                    description:
                                      'Other application frequencies that are not available in the standard code list',
                                  },
                                ),
                              ),
                              OtherCalculationFrequency: Type.Optional(
                                Type.Object(
                                  {
                                    Code: Type.Optional(
                                      Type.String({
                                        pattern: '^\\w{0,4}$',
                                        minLength: 0,
                                        maxLength: 4,
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Description: Type.String({
                                      minLength: 1,
                                      maxLength: 350,
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                    Name: Type.String({
                                      minLength: 1,
                                      maxLength: 70,
                                      description: 'Long name associated with the code',
                                    }),
                                  },
                                  {
                                    additionalProperties: false,
                                    description:
                                      'Other calculation frequency which is not available in the standard code set.',
                                  },
                                ),
                              ),
                              OtherFeeRateType: Type.Optional(
                                Type.Object(
                                  {
                                    Code: Type.Optional(
                                      Type.String({
                                        pattern: '^\\w{0,4}$',
                                        minLength: 0,
                                        maxLength: 4,
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Description: Type.String({
                                      minLength: 1,
                                      maxLength: 350,
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                    Name: Type.String({
                                      minLength: 1,
                                      maxLength: 70,
                                      description: 'Long name associated with the code',
                                    }),
                                  },
                                  {
                                    additionalProperties: false,
                                    description:
                                      'Other fee rate type code which is not available in the standard code set',
                                  },
                                ),
                              ),
                              OtherFeeType: Type.Optional(
                                Type.Object(
                                  {
                                    Code: Type.Optional(
                                      Type.String({
                                        pattern: '^\\w{0,4}$',
                                        minLength: 0,
                                        maxLength: 4,
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Description: Type.String({
                                      minLength: 1,
                                      maxLength: 350,
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                    Name: Type.String({
                                      minLength: 1,
                                      maxLength: 70,
                                      description: 'Long name associated with the code',
                                    }),
                                  },
                                  {
                                    additionalProperties: false,
                                    description:
                                      'Other Fee type which is not available in the standard code set',
                                  },
                                ),
                              ),
                              OverdraftControlIndicator: Type.Optional(
                                Type.Boolean({
                                  description:
                                    "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                }),
                              ),
                              OverdraftFeeChargeCap: Type.Optional(
                                Type.Array(
                                  Type.Object(
                                    {
                                      CappingPeriod: Type.Optional(
                                        Type.Union(
                                          [
                                            Type.Literal('Day'),
                                            Type.Literal('Half Year'),
                                            Type.Literal('Month'),
                                            Type.Literal('Quarter'),
                                            Type.Literal('Week'),
                                            Type.Literal('Year'),
                                          ],
                                          {
                                            description:
                                              'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                          },
                                        ),
                                      ),
                                      FeeCapAmount: Type.Optional(
                                        Type.String({
                                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                          description: 'Cap amount charged for a fee/charge',
                                        }),
                                      ),
                                      FeeCapOccurrence: Type.Optional(
                                        Type.Number({
                                          description:
                                            'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                        }),
                                      ),
                                      FeeType: Type.Array(
                                        Type.Union(
                                          [
                                            Type.Literal('ArrangedOverdraft'),
                                            Type.Literal('AnnualReview'),
                                            Type.Literal('EmergencyBorrowing'),
                                            Type.Literal('BorrowingItem'),
                                            Type.Literal('OverdraftRenewal'),
                                            Type.Literal('OverdraftSetup'),
                                            Type.Literal('Surcharge'),
                                            Type.Literal('TempOverdraft'),
                                            Type.Literal('UnauthorisedBorrowing'),
                                            Type.Literal('UnauthorisedPaidTrans'),
                                            Type.Literal('Other'),
                                            Type.Literal('UnauthorisedUnpaidTrans'),
                                          ],
                                          { description: 'Overdraft fee type' },
                                        ),
                                        {
                                          minItems: 1,
                                          description: 'Fee/charge type which is being capped',
                                        },
                                      ),
                                      MinMaxType: Type.Union(
                                        [Type.Literal('Minimum'), Type.Literal('Maximum')],
                                        { description: 'Min Max type' },
                                      ),
                                      Notes: Type.Optional(
                                        Type.Array(
                                          Type.String({
                                            minLength: 1,
                                            maxLength: 2000,
                                            description: 'maxLength 2000 text',
                                          }),
                                          {
                                            description:
                                              'Notes related to Overdraft fee charge cap',
                                          },
                                        ),
                                      ),
                                      OtherFeeType: Type.Optional(
                                        Type.Array(
                                          Type.Object(
                                            {
                                              Code: Type.Optional(
                                                Type.String({
                                                  pattern: '^\\w{0,4}$',
                                                  minLength: 0,
                                                  maxLength: 4,
                                                  description:
                                                    'The four letter Mnemonic used within an XML file to identify a code',
                                                }),
                                              ),
                                              Description: Type.String({
                                                minLength: 1,
                                                maxLength: 350,
                                                description:
                                                  'Description to describe the purpose of the code',
                                              }),
                                              Name: Type.String({
                                                minLength: 1,
                                                maxLength: 70,
                                                description: 'Long name associated with the code',
                                              }),
                                            },
                                            {
                                              description:
                                                'Other fee type code which is not available in the standard code set',
                                            },
                                          ),
                                          {
                                            description:
                                              'Other fee type code which is not available in the standard code set',
                                          },
                                        ),
                                      ),
                                    },
                                    {
                                      description:
                                        'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                    },
                                  ),
                                  {
                                    description:
                                      'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                  },
                                ),
                              ),
                            },
                            { description: 'Details about the fees/charges' },
                          ),
                          { minItems: 1, description: 'Details about the fees/charges' },
                        ),
                      },
                      { description: 'Overdraft fees and charges details' },
                    ),
                    { description: 'Overdraft fees and charges details' },
                  ),
                ),
                OverdraftTierBand: Type.Array(
                  Type.Object(
                    {
                      AgreementLengthMax: Type.Optional(
                        Type.Number({
                          description:
                            'Specifies the maximum length of a band for a fixed overdraft agreement',
                        }),
                      ),
                      AgreementLengthMin: Type.Optional(
                        Type.Number({
                          description:
                            'Specifies the minimum length of a band for a fixed overdraft agreement',
                        }),
                      ),
                      AgreementPeriod: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('Day'),
                            Type.Literal('Half Year'),
                            Type.Literal('Month'),
                            Type.Literal('Quarter'),
                            Type.Literal('Week'),
                            Type.Literal('Year'),
                          ],
                          {
                            description:
                              'Specifies the period of a fixed length overdraft agreement',
                          },
                        ),
                      ),
                      BankGuaranteedIndicator: Type.Optional(
                        Type.Boolean({
                          description:
                            'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                        }),
                      ),
                      EAR: Type.Optional(
                        Type.String({
                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                          description:
                            'EAR means Effective Annual Rate and/or Equivalent Annual Rate (frequently\nused interchangeably), being the actual annual interest rate of an Overdraft.',
                        }),
                      ),
                      Identification: Type.Optional(
                        Type.String({
                          minLength: 1,
                          maxLength: 35,
                          description:
                            'Unique and unambiguous identification of a  Tier Band for a overdraft.',
                        }),
                      ),
                      Notes: Type.Optional(
                        Type.Array(
                          Type.String({
                            minLength: 1,
                            maxLength: 2000,
                            description: 'maxLength 2000 text',
                          }),
                          {
                            description:
                              'Optional additional notes to supplement the Tier/band details',
                          },
                        ),
                      ),
                      OverdraftFeesCharges: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              OverdraftFeeChargeCap: Type.Optional(
                                Type.Array(
                                  Type.Object(
                                    {
                                      CappingPeriod: Type.Optional(
                                        Type.Union(
                                          [
                                            Type.Literal('Day'),
                                            Type.Literal('Half Year'),
                                            Type.Literal('Month'),
                                            Type.Literal('Quarter'),
                                            Type.Literal('Week'),
                                            Type.Literal('Year'),
                                          ],
                                          {
                                            description:
                                              'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                          },
                                        ),
                                      ),
                                      FeeCapAmount: Type.Optional(
                                        Type.String({
                                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                          description: 'Cap amount charged for a fee/charge',
                                        }),
                                      ),
                                      FeeCapOccurrence: Type.Optional(
                                        Type.Number({
                                          description:
                                            'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                        }),
                                      ),
                                      FeeType: Type.Array(
                                        Type.Union(
                                          [
                                            Type.Literal('ArrangedOverdraft'),
                                            Type.Literal('AnnualReview'),
                                            Type.Literal('EmergencyBorrowing'),
                                            Type.Literal('BorrowingItem'),
                                            Type.Literal('OverdraftRenewal'),
                                            Type.Literal('OverdraftSetup'),
                                            Type.Literal('Surcharge'),
                                            Type.Literal('TempOverdraft'),
                                            Type.Literal('UnauthorisedBorrowing'),
                                            Type.Literal('UnauthorisedPaidTrans'),
                                            Type.Literal('Other'),
                                            Type.Literal('UnauthorisedUnpaidTrans'),
                                          ],
                                          { description: 'Overdraft fee type' },
                                        ),
                                        {
                                          minItems: 1,
                                          description: 'Fee/charge type which is being capped',
                                        },
                                      ),
                                      MinMaxType: Type.Union(
                                        [Type.Literal('Minimum'), Type.Literal('Maximum')],
                                        { description: 'Min Max type' },
                                      ),
                                      Notes: Type.Optional(
                                        Type.Array(
                                          Type.String({
                                            minLength: 1,
                                            maxLength: 2000,
                                            description: 'maxLength 2000 text',
                                          }),
                                          {
                                            description:
                                              'Notes related to Overdraft fee charge cap',
                                          },
                                        ),
                                      ),
                                      OtherFeeType: Type.Optional(
                                        Type.Array(
                                          Type.Object(
                                            {
                                              Code: Type.Optional(
                                                Type.String({
                                                  pattern: '^\\w{0,4}$',
                                                  minLength: 0,
                                                  maxLength: 4,
                                                  description:
                                                    'The four letter Mnemonic used within an XML file to identify a code',
                                                }),
                                              ),
                                              Description: Type.String({
                                                minLength: 1,
                                                maxLength: 350,
                                                description:
                                                  'Description to describe the purpose of the code',
                                              }),
                                              Name: Type.String({
                                                minLength: 1,
                                                maxLength: 70,
                                                description: 'Long name associated with the code',
                                              }),
                                            },
                                            {
                                              description:
                                                'Other fee type code which is not available in the standard code set',
                                            },
                                          ),
                                          {
                                            description:
                                              'Other fee type code which is not available in the standard code set',
                                          },
                                        ),
                                      ),
                                    },
                                    {
                                      description:
                                        'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                    },
                                  ),
                                  {
                                    description:
                                      'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                  },
                                ),
                              ),
                              OverdraftFeeChargeDetail: Type.Array(
                                Type.Object(
                                  {
                                    ApplicationFrequency: Type.Union(
                                      [
                                        Type.Literal('OnClosing'),
                                        Type.Literal('OnOpening'),
                                        Type.Literal('ChargingPeriod'),
                                        Type.Literal('Daily'),
                                        Type.Literal('PerItem'),
                                        Type.Literal('Monthly'),
                                        Type.Literal('OnAnniversary'),
                                        Type.Literal('Other'),
                                        Type.Literal('PerHundredPounds'),
                                        Type.Literal('PerHour'),
                                        Type.Literal('PerOccurrence'),
                                        Type.Literal('PerSheet'),
                                        Type.Literal('PerTransaction'),
                                        Type.Literal('PerTransactionAmount'),
                                        Type.Literal('PerTransactionPercentage'),
                                        Type.Literal('Quarterly'),
                                        Type.Literal('SixMonthly'),
                                        Type.Literal('StatementMonthly'),
                                        Type.Literal('Weekly'),
                                        Type.Literal('Yearly'),
                                      ],
                                      {
                                        description:
                                          'Frequency at which the overdraft charge is applied to the account',
                                      },
                                    ),
                                    CalculationFrequency: Type.Optional(
                                      Type.Union(
                                        [
                                          Type.Literal('OnClosing'),
                                          Type.Literal('OnOpening'),
                                          Type.Literal('ChargingPeriod'),
                                          Type.Literal('Daily'),
                                          Type.Literal('PerItem'),
                                          Type.Literal('Monthly'),
                                          Type.Literal('OnAnniversary'),
                                          Type.Literal('Other'),
                                          Type.Literal('PerHundredPounds'),
                                          Type.Literal('PerHour'),
                                          Type.Literal('PerOccurrence'),
                                          Type.Literal('PerSheet'),
                                          Type.Literal('PerTransaction'),
                                          Type.Literal('PerTransactionAmount'),
                                          Type.Literal('PerTransactionPercentage'),
                                          Type.Literal('Quarterly'),
                                          Type.Literal('SixMonthly'),
                                          Type.Literal('StatementMonthly'),
                                          Type.Literal('Weekly'),
                                          Type.Literal('Yearly'),
                                        ],
                                        {
                                          description:
                                            'How often is the overdraft fee/charge calculated for the account.',
                                        },
                                      ),
                                    ),
                                    FeeAmount: Type.Optional(
                                      Type.String({
                                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                        description:
                                          'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                                      }),
                                    ),
                                    FeeRate: Type.Optional(
                                      Type.String({
                                        pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                        description:
                                          'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                      }),
                                    ),
                                    FeeRateType: Type.Optional(
                                      Type.Union([Type.Literal('Gross'), Type.Literal('Other')], {
                                        description:
                                          'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                      }),
                                    ),
                                    FeeType: Type.Union(
                                      [
                                        Type.Literal('ArrangedOverdraft'),
                                        Type.Literal('AnnualReview'),
                                        Type.Literal('EmergencyBorrowing'),
                                        Type.Literal('BorrowingItem'),
                                        Type.Literal('OverdraftRenewal'),
                                        Type.Literal('OverdraftSetup'),
                                        Type.Literal('Surcharge'),
                                        Type.Literal('TempOverdraft'),
                                        Type.Literal('UnauthorisedBorrowing'),
                                        Type.Literal('UnauthorisedPaidTrans'),
                                        Type.Literal('Other'),
                                        Type.Literal('UnauthorisedUnpaidTrans'),
                                      ],
                                      { description: 'Overdraft fee type' },
                                    ),
                                    IncrementalBorrowingAmount: Type.Optional(
                                      Type.String({
                                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                        description:
                                          'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                                      }),
                                    ),
                                    NegotiableIndicator: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          'Indicates whether fee and charges are negotiable',
                                      }),
                                    ),
                                    Notes: Type.Optional(
                                      Type.Array(
                                        Type.String({
                                          minLength: 1,
                                          maxLength: 2000,
                                          description: 'maxLength 2000 text',
                                        }),
                                        {
                                          description:
                                            'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                        },
                                      ),
                                    ),
                                    OtherApplicationFrequency: Type.Optional(
                                      Type.Object(
                                        {
                                          Code: Type.Optional(
                                            Type.String({
                                              pattern: '^\\w{0,4}$',
                                              minLength: 0,
                                              maxLength: 4,
                                              description:
                                                'The four letter Mnemonic used within an XML file to identify a code',
                                            }),
                                          ),
                                          Description: Type.String({
                                            minLength: 1,
                                            maxLength: 350,
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                          Name: Type.String({
                                            minLength: 1,
                                            maxLength: 70,
                                            description: 'Long name associated with the code',
                                          }),
                                        },
                                        {
                                          additionalProperties: false,
                                          description:
                                            'Other application frequencies that are not available in the standard code list',
                                        },
                                      ),
                                    ),
                                    OtherCalculationFrequency: Type.Optional(
                                      Type.Object(
                                        {
                                          Code: Type.Optional(
                                            Type.String({
                                              pattern: '^\\w{0,4}$',
                                              minLength: 0,
                                              maxLength: 4,
                                              description:
                                                'The four letter Mnemonic used within an XML file to identify a code',
                                            }),
                                          ),
                                          Description: Type.String({
                                            minLength: 1,
                                            maxLength: 350,
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                          Name: Type.String({
                                            minLength: 1,
                                            maxLength: 70,
                                            description: 'Long name associated with the code',
                                          }),
                                        },
                                        {
                                          additionalProperties: false,
                                          description:
                                            'Other calculation frequency which is not available in the standard code set.',
                                        },
                                      ),
                                    ),
                                    OtherFeeRateType: Type.Optional(
                                      Type.Object(
                                        {
                                          Code: Type.Optional(
                                            Type.String({
                                              pattern: '^\\w{0,4}$',
                                              minLength: 0,
                                              maxLength: 4,
                                              description:
                                                'The four letter Mnemonic used within an XML file to identify a code',
                                            }),
                                          ),
                                          Description: Type.String({
                                            minLength: 1,
                                            maxLength: 350,
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                          Name: Type.String({
                                            minLength: 1,
                                            maxLength: 70,
                                            description: 'Long name associated with the code',
                                          }),
                                        },
                                        {
                                          additionalProperties: false,
                                          description:
                                            'Other fee rate type code which is not available in the standard code set',
                                        },
                                      ),
                                    ),
                                    OtherFeeType: Type.Optional(
                                      Type.Object(
                                        {
                                          Code: Type.Optional(
                                            Type.String({
                                              pattern: '^\\w{0,4}$',
                                              minLength: 0,
                                              maxLength: 4,
                                              description:
                                                'The four letter Mnemonic used within an XML file to identify a code',
                                            }),
                                          ),
                                          Description: Type.String({
                                            minLength: 1,
                                            maxLength: 350,
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                          Name: Type.String({
                                            minLength: 1,
                                            maxLength: 70,
                                            description: 'Long name associated with the code',
                                          }),
                                        },
                                        {
                                          additionalProperties: false,
                                          description:
                                            'Other Fee type which is not available in the standard code set',
                                        },
                                      ),
                                    ),
                                    OverdraftControlIndicator: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                      }),
                                    ),
                                    OverdraftFeeChargeCap: Type.Optional(
                                      Type.Array(
                                        Type.Object(
                                          {
                                            CappingPeriod: Type.Optional(
                                              Type.Union(
                                                [
                                                  Type.Literal('Day'),
                                                  Type.Literal('Half Year'),
                                                  Type.Literal('Month'),
                                                  Type.Literal('Quarter'),
                                                  Type.Literal('Week'),
                                                  Type.Literal('Year'),
                                                ],
                                                {
                                                  description:
                                                    'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                                },
                                              ),
                                            ),
                                            FeeCapAmount: Type.Optional(
                                              Type.String({
                                                pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                                description: 'Cap amount charged for a fee/charge',
                                              }),
                                            ),
                                            FeeCapOccurrence: Type.Optional(
                                              Type.Number({
                                                description:
                                                  'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                              }),
                                            ),
                                            FeeType: Type.Array(
                                              Type.Union(
                                                [
                                                  Type.Literal('ArrangedOverdraft'),
                                                  Type.Literal('AnnualReview'),
                                                  Type.Literal('EmergencyBorrowing'),
                                                  Type.Literal('BorrowingItem'),
                                                  Type.Literal('OverdraftRenewal'),
                                                  Type.Literal('OverdraftSetup'),
                                                  Type.Literal('Surcharge'),
                                                  Type.Literal('TempOverdraft'),
                                                  Type.Literal('UnauthorisedBorrowing'),
                                                  Type.Literal('UnauthorisedPaidTrans'),
                                                  Type.Literal('Other'),
                                                  Type.Literal('UnauthorisedUnpaidTrans'),
                                                ],
                                                { description: 'Overdraft fee type' },
                                              ),
                                              {
                                                minItems: 1,
                                                description:
                                                  'Fee/charge type which is being capped',
                                              },
                                            ),
                                            MinMaxType: Type.Union(
                                              [Type.Literal('Minimum'), Type.Literal('Maximum')],
                                              { description: 'Min Max type' },
                                            ),
                                            Notes: Type.Optional(
                                              Type.Array(
                                                Type.String({
                                                  minLength: 1,
                                                  maxLength: 2000,
                                                  description: 'maxLength 2000 text',
                                                }),
                                                {
                                                  description:
                                                    'Notes related to Overdraft fee charge cap',
                                                },
                                              ),
                                            ),
                                            OtherFeeType: Type.Optional(
                                              Type.Array(
                                                Type.Object(
                                                  {
                                                    Code: Type.Optional(
                                                      Type.String({
                                                        pattern: '^\\w{0,4}$',
                                                        minLength: 0,
                                                        maxLength: 4,
                                                        description:
                                                          'The four letter Mnemonic used within an XML file to identify a code',
                                                      }),
                                                    ),
                                                    Description: Type.String({
                                                      minLength: 1,
                                                      maxLength: 350,
                                                      description:
                                                        'Description to describe the purpose of the code',
                                                    }),
                                                    Name: Type.String({
                                                      minLength: 1,
                                                      maxLength: 70,
                                                      description:
                                                        'Long name associated with the code',
                                                    }),
                                                  },
                                                  {
                                                    description:
                                                      'Other fee type code which is not available in the standard code set',
                                                  },
                                                ),
                                                {
                                                  description:
                                                    'Other fee type code which is not available in the standard code set',
                                                },
                                              ),
                                            ),
                                          },
                                          {
                                            description:
                                              'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                          },
                                        ),
                                        {
                                          description:
                                            'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                        },
                                      ),
                                    ),
                                  },
                                  { description: 'Details about the fees/charges' },
                                ),
                                { minItems: 1, description: 'Details about the fees/charges' },
                              ),
                            },
                            { description: 'Overdraft fees and charges' },
                          ),
                          { description: 'Overdraft fees and charges' },
                        ),
                      ),
                      OverdraftInterestChargingCoverage: Type.Optional(
                        Type.Union(
                          [Type.Literal('Banded'), Type.Literal('Tiered'), Type.Literal('Whole')],
                          {
                            description:
                              'Refers to which interest rate is applied when interests are tiered. For example, if an overdraft balance is £2k and the interest tiers are:- 0-£500 0.1%, 500-1000 0.2%, 1000-10000 0.5%, then the applicable interest rate could either be 0.5% of the entire balance (since the account balance sits in the top interest tier) or (0.1%*500)+(0.2%*500)+(0.5%*1000). In the 1st situation, we say the interest is applied to the ‘Whole’ of the account balance,  and in the 2nd that it is ‘Tiered’.',
                          },
                        ),
                      ),
                      RepresentativeAPR: Type.Optional(
                        Type.String({
                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                          description:
                            'An annual percentage rate (APR) is the annual rate charged for borrowing or earned through an investment. APR is expressed as a percentage that represents the actual yearly cost of funds over the term of a loan. This includes any fees or additional costs associated with the transaction but does not take compounding into account.',
                        }),
                      ),
                      TierValueMax: Type.Optional(
                        Type.String({
                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                          description: 'Maximum value of Overdraft Tier/Band',
                        }),
                      ),
                      TierValueMin: Type.String({
                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                        description: 'Minimum value of Overdraft Tier/Band',
                      }),
                    },
                    { description: 'Provides overdraft details for a specific tier or band' },
                  ),
                  {
                    minItems: 1,
                    description: 'Provides overdraft details for a specific tier or band',
                  },
                ),
                OverdraftType: Type.Optional(
                  Type.Union([Type.Literal('Committed'), Type.Literal('OnDemand')], {
                    description:
                      "An overdraft can either be 'committed' which means that the facility cannot be withdrawn without reasonable notification before it's agreed end date, or 'on demand' which means that the financial institution can demand repayment at any point in time.",
                  }),
                ),
                TierBandMethod: Type.Union(
                  [Type.Literal('Banded'), Type.Literal('Tiered'), Type.Literal('Whole')],
                  {
                    description:
                      "The methodology of how overdraft is charged. It can be:\n'Whole'  Where the same charge/rate is applied to the entirety of the overdraft balance (where charges are applicable). \n'Tiered' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount tiers defined by the lending financial organisation\n'Banded' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount bands defined by a government organisation.",
                  },
                ),
              },
              { description: 'Tier band set details' },
            ),
            { minItems: 1, description: 'Tier band set details' },
          ),
        },
        { additionalProperties: false, description: 'Borrowing details' },
      ),
    ),
    ProductDetails: Type.Optional(
      Type.Object(
        {
          FeeFreeLength: Type.Optional(
            Type.Number({ description: 'The length/duration of the fee free period' }),
          ),
          FeeFreeLengthPeriod: Type.Optional(
            Type.Union(
              [
                Type.Literal('Day'),
                Type.Literal('Half Year'),
                Type.Literal('Month'),
                Type.Literal('Quarter'),
                Type.Literal('Week'),
                Type.Literal('Year'),
              ],
              {
                description:
                  'The unit of period (days, weeks, months etc.) of the promotional length',
              },
            ),
          ),
          Notes: Type.Optional(
            Type.Array(
              Type.String({ minLength: 1, maxLength: 2000, description: 'maxLength 2000 text' }),
              { description: 'Optional additional notes to supplement the Core product details' },
            ),
          ),
          Segment: Type.Optional(
            Type.Array(
              Type.Union(
                [
                  Type.Literal('ClientAccount'),
                  Type.Literal('Standard'),
                  Type.Literal('NonCommercialChaitiesClbSoc'),
                  Type.Literal('NonCommercialPublicAuthGovt'),
                  Type.Literal('Religious'),
                  Type.Literal('SectorSpecific'),
                  Type.Literal('Startup'),
                  Type.Literal('Switcher'),
                ],
                {
                  description:
                    'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\n\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to BCA products, they are segmented in relation to different markets that they wish to focus on. ',
                },
              ),
              {
                description:
                  'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\n\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to BCA products, they are segmented in relation to different markets that they wish to focus on. ',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'OBBCAData1', additionalProperties: false },
)

export type OBBCAData1 = Static<typeof OBBCAData1Schema>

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
  { ref: 'OBBalanceType1Code', description: 'Balance type, in a coded form.' },
)

export type OBBalanceType1Code = Static<typeof OBBalanceType1CodeSchema>

export const OBBankTransactionCodeStructure1Schema = Type.Object(
  {
    Code: Type.String({ description: 'Specifies the family within a domain.' }),
    SubCode: Type.String({
      description: 'Specifies the sub-product family within a specific family.',
    }),
  },
  {
    ref: 'OBBankTransactionCodeStructure1',
    description:
      'Set of elements used to fully identify the type of underlying transaction resulting in an entry.',
  },
)

export type OBBankTransactionCodeStructure1 = Static<typeof OBBankTransactionCodeStructure1Schema>

export const OBBeneficiaryType1CodeSchema = Type.Union(
  [Type.Literal('Trusted'), Type.Literal('Ordinary')],
  { ref: 'OBBeneficiaryType1Code', description: 'Specifies the Beneficiary Type.' },
)

export type OBBeneficiaryType1Code = Static<typeof OBBeneficiaryType1CodeSchema>

export const OBCashAccount50Schema = Type.Object(
  {
    Identification: Identification0Schema,
    Name: Type.Optional(Name0Schema),
    SchemeName: OBExternalAccountIdentification4CodeSchema,
    SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
  },
  {
    ref: 'OBCashAccount5_0',
    description: 'Provides the details to identify the beneficiary account.',
  },
)

export type OBCashAccount50 = Static<typeof OBCashAccount50Schema>

export const PostCodeSchema = Type.String({
  ref: 'PostCode',
  minLength: 1,
  maxLength: 16,
  description:
    'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail.',
})

export type PostCode = Static<typeof PostCodeSchema>

export const StreetNameSchema = Type.String({
  ref: 'StreetName',
  minLength: 1,
  maxLength: 70,
  description: 'Name of a street or thoroughfare.',
})

export type StreetName = Static<typeof StreetNameSchema>

export const TownNameSchema = Type.String({
  ref: 'TownName',
  minLength: 1,
  maxLength: 35,
  description: 'Name of a built-up area, with defined boundaries, and a local government.',
})

export type TownName = Static<typeof TownNameSchema>

export const OBPostalAddress6Schema = Type.Object(
  {
    AddressLine: Type.Optional(
      Type.Array(
        Type.String({
          minLength: 1,
          maxLength: 70,
          description:
            'Information that locates and identifies a specific address, as defined by postal services, presented in free format text.',
        }),
        { minItems: 0, maxItems: 7 },
      ),
    ),
    AddressType: Type.Optional(OBAddressTypeCodeSchema),
    BuildingNumber: Type.Optional(BuildingNumberSchema),
    Country: Type.Optional(
      Type.String({ pattern: '^[A-Z]{2,2}$', description: 'Nation with its own government.' }),
    ),
    CountrySubDivision: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 35,
        description: 'Identifies a subdivision of a country such as state, region, county.',
      }),
    ),
    Department: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 70,
        description: 'Identification of a division of a large organisation or building.',
      }),
    ),
    PostCode: Type.Optional(PostCodeSchema),
    StreetName: Type.Optional(StreetNameSchema),
    SubDepartment: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 70,
        description: 'Identification of a sub-division of a large organisation or building.',
      }),
    ),
    TownName: Type.Optional(TownNameSchema),
  },
  {
    ref: 'OBPostalAddress6',
    description:
      'Information that locates and identifies a specific address, as defined by postal services.',
  },
)

export type OBPostalAddress6 = Static<typeof OBPostalAddress6Schema>

export const OBBranchAndFinancialInstitutionIdentification60Schema = Type.Object(
  {
    Identification: Type.Optional(Identification1Schema),
    Name: Type.Optional(Name1Schema),
    PostalAddress: Type.Optional(OBPostalAddress6Schema),
    SchemeName: Type.Optional(OBExternalFinancialInstitutionIdentification4CodeSchema),
  },
  {
    ref: 'OBBranchAndFinancialInstitutionIdentification6_0',
    description:
      'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
  },
)

export type OBBranchAndFinancialInstitutionIdentification60 = Static<
  typeof OBBranchAndFinancialInstitutionIdentification60Schema
>

export const ReferenceSchema = Type.String({
  ref: 'Reference',
  minLength: 1,
  maxLength: 35,
  description:
    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
})

export type Reference = Static<typeof ReferenceSchema>

export const OBSupplementaryData1Schema = Type.Object(
  {},
  {
    ref: 'OBSupplementaryData1',
    description:
      'Additional information that can not be captured in the structured fields and/or any other specific block.',
  },
)

export type OBSupplementaryData1 = Static<typeof OBSupplementaryData1Schema>

export const OBBeneficiary5Schema = Type.Object(
  {
    AccountId: Type.Optional(AccountIdSchema),
    BeneficiaryId: Type.Optional(BeneficiaryIdSchema),
    BeneficiaryType: Type.Optional(OBBeneficiaryType1CodeSchema),
    CreditorAccount: Type.Optional(OBCashAccount50Schema),
    CreditorAgent: Type.Optional(OBBranchAndFinancialInstitutionIdentification60Schema),
    Reference: Type.Optional(ReferenceSchema),
    SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
  },
  { ref: 'OBBeneficiary5', additionalProperties: false },
)

export type OBBeneficiary5 = Static<typeof OBBeneficiary5Schema>

export const OBBeneficiary5BasicSchema = Type.Object(
  {
    AccountId: Type.Optional(AccountIdSchema),
    BeneficiaryId: Type.Optional(BeneficiaryIdSchema),
    BeneficiaryType: Type.Optional(OBBeneficiaryType1CodeSchema),
    Reference: Type.Optional(ReferenceSchema),
    SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
  },
  { ref: 'OBBeneficiary5Basic', additionalProperties: false },
)

export type OBBeneficiary5Basic = Static<typeof OBBeneficiary5BasicSchema>

export const OBBeneficiary5DetailSchema = Type.Object(
  {
    AccountId: Type.Optional(AccountIdSchema),
    BeneficiaryId: Type.Optional(BeneficiaryIdSchema),
    BeneficiaryType: Type.Optional(OBBeneficiaryType1CodeSchema),
    CreditorAccount: OBCashAccount50Schema,
    CreditorAgent: Type.Optional(OBBranchAndFinancialInstitutionIdentification60Schema),
    Reference: Type.Optional(ReferenceSchema),
    SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
  },
  { ref: 'OBBeneficiary5Detail', additionalProperties: false },
)

export type OBBeneficiary5Detail = Static<typeof OBBeneficiary5DetailSchema>

export const OBBranchAndFinancialInstitutionIdentification51Schema = Type.Object(
  {
    Identification: Identification1Schema,
    SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema,
  },
  {
    ref: 'OBBranchAndFinancialInstitutionIdentification5_1',
    description:
      'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
  },
)

export type OBBranchAndFinancialInstitutionIdentification51 = Static<
  typeof OBBranchAndFinancialInstitutionIdentification51Schema
>

export const OBBranchAndFinancialInstitutionIdentification61Schema = Type.Object(
  {
    Identification: Type.Optional(Identification2Schema),
    Name: Type.Optional(Name1Schema),
    PostalAddress: Type.Optional(OBPostalAddress6Schema),
    SchemeName: Type.Optional(OBExternalFinancialInstitutionIdentification4CodeSchema),
  },
  {
    ref: 'OBBranchAndFinancialInstitutionIdentification6_1',
    description: 'Financial institution servicing an account for the creditor.',
  },
)

export type OBBranchAndFinancialInstitutionIdentification61 = Static<
  typeof OBBranchAndFinancialInstitutionIdentification61Schema
>

export const OBBranchAndFinancialInstitutionIdentification62Schema = Type.Object(
  {
    Identification: Type.Optional(Identification2Schema),
    Name: Type.Optional(Name1Schema),
    PostalAddress: Type.Optional(OBPostalAddress6Schema),
    SchemeName: Type.Optional(OBExternalFinancialInstitutionIdentification4CodeSchema),
  },
  {
    ref: 'OBBranchAndFinancialInstitutionIdentification6_2',
    description: 'Financial institution servicing an account for the debtor.',
  },
)

export type OBBranchAndFinancialInstitutionIdentification62 = Static<
  typeof OBBranchAndFinancialInstitutionIdentification62Schema
>

export const OBCashAccount51Schema = Type.Object(
  {
    Identification: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Beneficiary account identification.',
    }),
    Name: Type.Optional(Name0Schema),
    SchemeName: OBExternalAccountIdentification4CodeSchema,
    SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
  },
  {
    ref: 'OBCashAccount5_1',
    description: 'Provides the details to identify the beneficiary account.',
  },
)

export type OBCashAccount51 = Static<typeof OBCashAccount51Schema>

export const OBCashAccount60Schema = Type.Object(
  {
    Identification: Type.Optional(Identification0Schema),
    Name: Type.Optional(Name0Schema),
    SchemeName: Type.Optional(OBExternalAccountIdentification4CodeSchema),
    SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
  },
  {
    ref: 'OBCashAccount6_0',
    description:
      'Unambiguous identification of the account of the creditor, in the case of a debit transaction.',
  },
)

export type OBCashAccount60 = Static<typeof OBCashAccount60Schema>

export const OBCashAccount61Schema = Type.Object(
  {
    Identification: Type.Optional(Identification0Schema),
    Name: Type.Optional(Name0Schema),
    SchemeName: Type.Optional(OBExternalAccountIdentification4CodeSchema),
    SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
  },
  {
    ref: 'OBCashAccount6_1',
    description:
      'Unambiguous identification of the account of the debtor, in the case of a crebit transaction.',
  },
)

export type OBCashAccount61 = Static<typeof OBCashAccount61Schema>

export const OBCreditDebitCode0Schema = Type.Union(
  [Type.Literal('Credit'), Type.Literal('Debit')],
  {
    ref: 'OBCreditDebitCode_0',
    description:
      'Indicates whether the amount is a credit or a debit. \nUsage: A zero amount is considered to be a credit amount.',
  },
)

export type OBCreditDebitCode0 = Static<typeof OBCreditDebitCode0Schema>

export const OBCreditDebitCode1Schema = Type.Union(
  [Type.Literal('Credit'), Type.Literal('Debit')],
  {
    ref: 'OBCreditDebitCode_1',
    description: 'Indicates whether the transaction is a credit or a debit entry.',
  },
)

export type OBCreditDebitCode1 = Static<typeof OBCreditDebitCode1Schema>

export const OBCreditDebitCode2Schema = Type.Union(
  [Type.Literal('Credit'), Type.Literal('Debit')],
  {
    ref: 'OBCreditDebitCode_2',
    description:
      'Indicates whether the balance is a credit or a debit balance. \nUsage: A zero balance is considered to be a credit balance.',
  },
)

export type OBCreditDebitCode2 = Static<typeof OBCreditDebitCode2Schema>

export const OBCurrencyExchange5Schema = Type.Object(
  {
    ContractIdentification: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 35,
        description:
          'Unique identification to unambiguously identify the foreign exchange contract.',
      }),
    ),
    ExchangeRate: Type.Number({
      description:
        'Factor used to convert an amount from one currency into another. This reflects the price at which one currency was bought with another currency.\nUsage: ExchangeRate expresses the ratio between UnitCurrency and QuotedCurrency (ExchangeRate = UnitCurrency/QuotedCurrency).',
    }),
    InstructedAmount: Type.Optional(
      Type.Object(
        {
          Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
          Currency: ActiveOrHistoricCurrencyCode1Schema,
        },
        {
          description:
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.',
        },
      ),
    ),
    QuotationDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Date and time at which an exchange rate is quoted.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      }),
    ),
    SourceCurrency: Type.String({
      pattern: '^[A-Z]{3,3}$',
      description: 'Currency from which an amount is to be converted in a currency conversion.',
    }),
    TargetCurrency: Type.Optional(
      Type.String({
        pattern: '^[A-Z]{3,3}$',
        description: 'Currency into which an amount is to be converted in a currency conversion.',
      }),
    ),
    UnitCurrency: Type.Optional(
      Type.String({
        pattern: '^[A-Z]{3,3}$',
        description:
          'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
      }),
    ),
  },
  {
    ref: 'OBCurrencyExchange5',
    description: 'Set of elements used to provide details on the currency exchange.',
  },
)

export type OBCurrencyExchange5 = Static<typeof OBCurrencyExchange5Schema>

export const OBEntryStatus1CodeSchema = Type.Union(
  [Type.Literal('Booked'), Type.Literal('Pending')],
  {
    ref: 'OBEntryStatus1Code',
    description: 'Status of a transaction entry on the books of the account servicer.',
  },
)

export type OBEntryStatus1Code = Static<typeof OBEntryStatus1CodeSchema>

export const OBError1Schema = Type.Object(
  {
    ErrorCode: Type.String({
      description: 'Low level textual error code, e.g., UK.OBIE.Field.Missing',
    }),
    Message: Type.String({
      minLength: 1,
      maxLength: 500,
      description:
        "A description of the error that occurred. e.g., 'A mandatory field isn't supplied' or 'RequestedExecutionDateTime must be in future'\nOBIE doesn't standardise this field",
    }),
    Path: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 500,
        description:
          'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
      }),
    ),
    Url: Type.Optional(
      Type.String({
        description:
          'URL to help remediate the problem, or provide more information, or to API Reference, or help etc',
      }),
    ),
  },
  { ref: 'OBError1', additionalProperties: false, minProperties: 1 },
)

export type OBError1 = Static<typeof OBError1Schema>

export const OBErrorResponse1Schema = Type.Object(
  {
    Code: Type.String({
      minLength: 1,
      maxLength: 40,
      description: 'High level textual error code, to help categorize the errors.',
    }),
    Errors: Type.Array(OBError1Schema, { minItems: 1 }),
    Id: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 40,
        description:
          'A unique reference for the error instance, for audit purposes, in case of unknown/unclassified errors.',
      }),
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

export const OBExternalAccountRole1CodeSchema = Type.String({
  ref: 'OBExternalAccountRole1Code',
  description: 'A party’s role with respect to the related account.',
})

export type OBExternalAccountRole1Code = Static<typeof OBExternalAccountRole1CodeSchema>

export const OBExternalDirectDebitStatus1CodeSchema = Type.Union(
  [Type.Literal('Active'), Type.Literal('Inactive')],
  {
    ref: 'OBExternalDirectDebitStatus1Code',
    description: 'Specifies the status of the direct debit in code form.',
  },
)

export type OBExternalDirectDebitStatus1Code = Static<typeof OBExternalDirectDebitStatus1CodeSchema>

export const OBExternalLegalStructureType1CodeSchema = Type.String({
  ref: 'OBExternalLegalStructureType1Code',
  description: 'Legal standing of the party.',
})

export type OBExternalLegalStructureType1Code = Static<
  typeof OBExternalLegalStructureType1CodeSchema
>

export const OBExternalPartyType1CodeSchema = Type.Union(
  [Type.Literal('Delegate'), Type.Literal('Joint'), Type.Literal('Sole')],
  { ref: 'OBExternalPartyType1Code', description: 'Party type, in a coded form.' },
)

export type OBExternalPartyType1Code = Static<typeof OBExternalPartyType1CodeSchema>

export const OBExternalScheduleType1CodeSchema = Type.Union(
  [Type.Literal('Arrival'), Type.Literal('Execution')],
  {
    ref: 'OBExternalScheduleType1Code',
    description: 'Specifies the scheduled payment date type requested',
  },
)

export type OBExternalScheduleType1Code = Static<typeof OBExternalScheduleType1CodeSchema>

export const OBExternalStandingOrderStatus1CodeSchema = Type.Union(
  [Type.Literal('Active'), Type.Literal('Inactive')],
  {
    ref: 'OBExternalStandingOrderStatus1Code',
    description: 'Specifies the status of the standing order in code form.',
  },
)

export type OBExternalStandingOrderStatus1Code = Static<
  typeof OBExternalStandingOrderStatus1CodeSchema
>

export const OBExternalStatementAmountType1CodeSchema = Type.String({
  ref: 'OBExternalStatementAmountType1Code',
  description: 'Amount type, in a coded form.',
})

export type OBExternalStatementAmountType1Code = Static<
  typeof OBExternalStatementAmountType1CodeSchema
>

export const OBExternalStatementBenefitType1CodeSchema = Type.String({
  ref: 'OBExternalStatementBenefitType1Code',
  description: 'Benefit type, in a coded form.',
})

export type OBExternalStatementBenefitType1Code = Static<
  typeof OBExternalStatementBenefitType1CodeSchema
>

export const OBExternalStatementDateTimeType1CodeSchema = Type.String({
  ref: 'OBExternalStatementDateTimeType1Code',
  description: 'Date time type, in a coded form.',
})

export type OBExternalStatementDateTimeType1Code = Static<
  typeof OBExternalStatementDateTimeType1CodeSchema
>

export const OBExternalStatementFeeFrequency1CodeSchema = Type.String({
  ref: 'OBExternalStatementFeeFrequency1Code',
  description: 'How frequently the fee is applied to the Account.',
})

export type OBExternalStatementFeeFrequency1Code = Static<
  typeof OBExternalStatementFeeFrequency1CodeSchema
>

export const OBExternalStatementFeeRateType1CodeSchema = Type.String({
  ref: 'OBExternalStatementFeeRateType1Code',
  description: 'Description that may be available for the statement fee rate type.',
})

export type OBExternalStatementFeeRateType1Code = Static<
  typeof OBExternalStatementFeeRateType1CodeSchema
>

export const OBExternalStatementFeeType1CodeSchema = Type.String({
  ref: 'OBExternalStatementFeeType1Code',
  description: 'Fee type, in a coded form.',
})

export type OBExternalStatementFeeType1Code = Static<typeof OBExternalStatementFeeType1CodeSchema>

export const OBExternalStatementInterestFrequency1CodeSchema = Type.String({
  ref: 'OBExternalStatementInterestFrequency1Code',
  description: 'Specifies the statement fee type requested',
})

export type OBExternalStatementInterestFrequency1Code = Static<
  typeof OBExternalStatementInterestFrequency1CodeSchema
>

export const OBExternalStatementInterestRateType1CodeSchema = Type.String({
  ref: 'OBExternalStatementInterestRateType1Code',
  description: 'Description that may be available for the statement Interest rate type.',
})

export type OBExternalStatementInterestRateType1Code = Static<
  typeof OBExternalStatementInterestRateType1CodeSchema
>

export const OBExternalStatementInterestType1CodeSchema = Type.String({
  ref: 'OBExternalStatementInterestType1Code',
  description: 'Interest amount type, in a coded form.',
})

export type OBExternalStatementInterestType1Code = Static<
  typeof OBExternalStatementInterestType1CodeSchema
>

export const OBExternalStatementRateType1CodeSchema = Type.String({
  ref: 'OBExternalStatementRateType1Code',
  description: 'Statement rate type, in a coded form.',
})

export type OBExternalStatementRateType1Code = Static<typeof OBExternalStatementRateType1CodeSchema>

export const OBExternalStatementType1CodeSchema = Type.Union(
  [
    Type.Literal('AccountClosure'),
    Type.Literal('AccountOpening'),
    Type.Literal('Annual'),
    Type.Literal('Interim'),
    Type.Literal('RegularPeriodic'),
  ],
  { ref: 'OBExternalStatementType1Code', description: 'Statement type, in a coded form.' },
)

export type OBExternalStatementType1Code = Static<typeof OBExternalStatementType1CodeSchema>

export const OBExternalStatementValueType1CodeSchema = Type.String({
  ref: 'OBExternalStatementValueType1Code',
  description: 'Statement value type, in a coded form.',
})

export type OBExternalStatementValueType1Code = Static<
  typeof OBExternalStatementValueType1CodeSchema
>

export const OBMerchantDetails1Schema = Type.Object(
  {
    MerchantCategoryCode: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 4,
        description:
          'Category code conform to ISO 18245, related to the type of services or goods the merchant provides for the transaction.',
      }),
    ),
    MerchantName: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 350,
        description: 'Name by which the merchant is known.',
      }),
    ),
  },
  {
    ref: 'OBMerchantDetails1',
    description: 'Details of the merchant involved in the transaction.',
  },
)

export type OBMerchantDetails1 = Static<typeof OBMerchantDetails1Schema>

export const OBPCAData1Schema = Type.Object(
  {
    CreditInterest: Type.Optional(
      Type.Object(
        {
          TierBandSet: Type.Array(
            Type.Object(
              {
                CalculationMethod: Type.Optional(
                  Type.Union([Type.Literal('Compound'), Type.Literal('SimpleInterest')], {
                    description: 'Methods of calculating interest',
                  }),
                ),
                Destination: Type.Optional(
                  Type.Union([Type.Literal('PayAway'), Type.Literal('SelfCredit')], {
                    description:
                      'Describes whether accrued interest is payable only to the PCA or to another bank account',
                  }),
                ),
                Notes: Type.Optional(
                  Type.Array(
                    Type.String({
                      minLength: 1,
                      maxLength: 2000,
                      description: 'maxLength 2000 text',
                    }),
                    {
                      description:
                        'Optional additional notes to supplement the Tier Band Set details',
                    },
                  ),
                ),
                TierBand: Type.Array(
                  Type.Object(
                    {
                      AER: Type.String({
                        pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                        description:
                          'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \n\nRead more: Annual Equivalent Rate (AER) http://www.investopedia.com/terms/a/aer.asp#ixzz4gfR7IO1A',
                      }),
                      ApplicationFrequency: Type.Union(
                        [
                          Type.Literal('PerAcademicTerm'),
                          Type.Literal('Daily'),
                          Type.Literal('HalfYearly'),
                          Type.Literal('Monthly'),
                          Type.Literal('Other'),
                          Type.Literal('Quarterly'),
                          Type.Literal('PerStatementDate'),
                          Type.Literal('Weekly'),
                          Type.Literal('Yearly'),
                        ],
                        {
                          description:
                            "How often is interest applied to the PCA for this tier/band i.e. how often the financial institution pays accumulated interest to the customer's PCA.",
                        },
                      ),
                      BankInterestRate: Type.Optional(
                        Type.String({
                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                          description: 'Bank Interest for the PCA product',
                        }),
                      ),
                      BankInterestRateType: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('LinkedBaseRate'),
                            Type.Literal('Gross'),
                            Type.Literal('Net'),
                            Type.Literal('Other'),
                          ],
                          {
                            description:
                              'Interest rate types, other than AER, which financial institutions may use to describe the annual interest rate payable to the PCA.',
                          },
                        ),
                      ),
                      CalculationFrequency: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('PerAcademicTerm'),
                            Type.Literal('Daily'),
                            Type.Literal('HalfYearly'),
                            Type.Literal('Monthly'),
                            Type.Literal('Other'),
                            Type.Literal('Quarterly'),
                            Type.Literal('PerStatementDate'),
                            Type.Literal('Weekly'),
                            Type.Literal('Yearly'),
                          ],
                          {
                            description: 'How often is credit interest calculated for the account.',
                          },
                        ),
                      ),
                      DepositInterestAppliedCoverage: Type.Optional(
                        Type.Union([Type.Literal('Tiered'), Type.Literal('Whole')], {
                          description: 'Amount on which Interest applied.',
                        }),
                      ),
                      FixedVariableInterestRateType: Type.Union(
                        [Type.Literal('Fixed'), Type.Literal('Variable')],
                        { description: 'Type of interest rate, Fixed or Variable' },
                      ),
                      Identification: Type.Optional(
                        Type.String({
                          minLength: 1,
                          maxLength: 35,
                          description:
                            'Unique and unambiguous identification of a  Tier Band for a PCA.',
                        }),
                      ),
                      Notes: Type.Optional(
                        Type.Array(
                          Type.String({
                            minLength: 1,
                            maxLength: 2000,
                            description: 'maxLength 2000 text',
                          }),
                          {
                            description:
                              'Optional additional notes to supplement the Tier Band details',
                          },
                        ),
                      ),
                      OtherApplicationFrequency: Type.Optional(
                        Type.Object(
                          {
                            Code: Type.Optional(
                              Type.String({
                                pattern: '^\\w{0,4}$',
                                minLength: 0,
                                maxLength: 4,
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              }),
                            ),
                            Description: Type.String({
                              minLength: 1,
                              maxLength: 350,
                              description: 'Description to describe the purpose of the code',
                            }),
                            Name: Type.String({
                              minLength: 1,
                              maxLength: 70,
                              description: 'Long name associated with the code',
                            }),
                          },
                          {
                            additionalProperties: false,
                            description:
                              'Other application frequencies that are not available in the standard code list',
                          },
                        ),
                      ),
                      OtherBankInterestType: Type.Optional(
                        Type.Object(
                          {
                            Code: Type.Optional(
                              Type.String({
                                pattern: '^\\w{0,4}$',
                                minLength: 0,
                                maxLength: 4,
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              }),
                            ),
                            Description: Type.String({
                              minLength: 1,
                              maxLength: 350,
                              description: 'Description to describe the purpose of the code',
                            }),
                            Name: Type.String({
                              minLength: 1,
                              maxLength: 70,
                              description: 'Long name associated with the code',
                            }),
                          },
                          {
                            additionalProperties: false,
                            description:
                              'Other interest rate types which are not available in the standard code list',
                          },
                        ),
                      ),
                      OtherCalculationFrequency: Type.Optional(
                        Type.Object(
                          {
                            Code: Type.Optional(
                              Type.String({
                                pattern: '^\\w{0,4}$',
                                minLength: 0,
                                maxLength: 4,
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              }),
                            ),
                            Description: Type.String({
                              minLength: 1,
                              maxLength: 350,
                              description: 'Description to describe the purpose of the code',
                            }),
                            Name: Type.String({
                              minLength: 1,
                              maxLength: 70,
                              description: 'Long name associated with the code',
                            }),
                          },
                          {
                            additionalProperties: false,
                            description:
                              'Other calculation frequency which is not available in the standard code set.',
                          },
                        ),
                      ),
                      TierValueMaximum: Type.Optional(
                        Type.String({
                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                          description:
                            'Maximum deposit value for which the credit interest tier applies.',
                        }),
                      ),
                      TierValueMinimum: Type.String({
                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                        description:
                          'Minimum deposit value for which the credit interest tier applies.',
                      }),
                    },
                    { description: 'Tier Band Details' },
                  ),
                  { minItems: 1, description: 'Tier Band Details' },
                ),
                TierBandMethod: Type.Union([Type.Literal('Tiered'), Type.Literal('Whole')], {
                  description:
                    'The methodology of how credit interest is charged. It can be:-\n\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n\n3. Whole\nThe same interest rate is applied irrespective of the PCA balance',
                }),
              },
              {
                description:
                  'The group of tiers or bands for which credit interest can be applied.',
              },
            ),
            {
              minItems: 1,
              description: 'The group of tiers or bands for which credit interest can be applied.',
            },
          ),
        },
        {
          additionalProperties: false,
          description: 'Details about the interest that may be payable to the PCA account holders',
        },
      ),
    ),
    OtherFeesCharges: Type.Optional(
      Type.Object(
        {
          FeeChargeCap: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  CappingPeriod: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('AcademicTerm'),
                        Type.Literal('Day'),
                        Type.Literal('Half Year'),
                        Type.Literal('Month'),
                        Type.Literal('Quarter'),
                        Type.Literal('Week'),
                        Type.Literal('Year'),
                      ],
                      {
                        description:
                          'Period e.g. day, week, month etc. for which the fee/charge is capped',
                      },
                    ),
                  ),
                  FeeCapAmount: Type.Optional(
                    Type.String({
                      pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                      description:
                        'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                    }),
                  ),
                  FeeCapOccurrence: Type.Optional(
                    Type.Number({
                      description:
                        'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                    }),
                  ),
                  FeeType: Type.Array(
                    Type.Union(
                      [
                        Type.Literal('ServiceCAccountFee'),
                        Type.Literal('ServiceCAccountFeeMonthly'),
                        Type.Literal('ServiceCOther'),
                        Type.Literal('Other'),
                      ],
                      { description: 'Fee/charge type which is being capped' },
                    ),
                    { minItems: 1, description: 'Fee/charge type which is being capped' },
                  ),
                  MinMaxType: Type.Union([Type.Literal('Minimum'), Type.Literal('Maximum')], {
                    description:
                      'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                  }),
                  Notes: Type.Optional(
                    Type.Array(
                      Type.String({
                        minLength: 1,
                        maxLength: 2000,
                        description: 'maxLength 2000 text',
                      }),
                      { description: 'Free text for adding  extra details for fee charge cap' },
                    ),
                  ),
                  OtherFeeType: Type.Optional(
                    Type.Array(
                      Type.Object(
                        {
                          Code: Type.Optional(
                            Type.String({
                              pattern: '^\\w{0,4}$',
                              minLength: 0,
                              maxLength: 4,
                              description:
                                'The four letter Mnemonic used within an XML file to identify a code',
                            }),
                          ),
                          Description: Type.String({
                            minLength: 1,
                            maxLength: 350,
                            description: 'Description to describe the purpose of the code',
                          }),
                          Name: Type.String({
                            minLength: 1,
                            maxLength: 70,
                            description: 'Long name associated with the code',
                          }),
                        },
                        {
                          description:
                            'Other fee type code which is not available in the standard code set',
                        },
                      ),
                      {
                        description:
                          'Other fee type code which is not available in the standard code set',
                      },
                    ),
                  ),
                },
                {
                  description:
                    'Details about any caps (maximum charges) that apply to a particular fee/charge',
                },
              ),
              {
                description:
                  'Details about any caps (maximum charges) that apply to a particular fee/charge',
              },
            ),
          ),
          FeeChargeDetail: Type.Array(
            Type.Object(
              {
                ApplicationFrequency: Type.Union(
                  [
                    Type.Literal('AccountClosing'),
                    Type.Literal('AccountOpening'),
                    Type.Literal('AcademicTerm'),
                    Type.Literal('ChargingPeriod'),
                    Type.Literal('Daily'),
                    Type.Literal('PerItem'),
                    Type.Literal('Monthly'),
                    Type.Literal('OnAccountAnniversary'),
                    Type.Literal('Other'),
                    Type.Literal('PerHour'),
                    Type.Literal('PerOccurrence'),
                    Type.Literal('PerSheet'),
                    Type.Literal('PerTransaction'),
                    Type.Literal('PerTransactionAmount'),
                    Type.Literal('PerTransactionPercentage'),
                    Type.Literal('Quarterly'),
                    Type.Literal('SixMonthly'),
                    Type.Literal('StatementMonthly'),
                    Type.Literal('Weekly'),
                    Type.Literal('Yearly'),
                  ],
                  { description: 'How frequently the fee/charge is applied to the account' },
                ),
                CalculationFrequency: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('AccountClosing'),
                      Type.Literal('AccountOpening'),
                      Type.Literal('AcademicTerm'),
                      Type.Literal('ChargingPeriod'),
                      Type.Literal('Daily'),
                      Type.Literal('PerItem'),
                      Type.Literal('Monthly'),
                      Type.Literal('OnAccountAnniversary'),
                      Type.Literal('Other'),
                      Type.Literal('PerHour'),
                      Type.Literal('PerOccurrence'),
                      Type.Literal('PerSheet'),
                      Type.Literal('PerTransaction'),
                      Type.Literal('PerTransactionAmount'),
                      Type.Literal('PerTransactionPercentage'),
                      Type.Literal('Quarterly'),
                      Type.Literal('SixMonthly'),
                      Type.Literal('StatementMonthly'),
                      Type.Literal('Weekly'),
                      Type.Literal('Yearly'),
                    ],
                    { description: 'How frequently the fee/charge is calculated' },
                  ),
                ),
                FeeAmount: Type.Optional(
                  Type.String({
                    pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                    description:
                      'Fee Amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                  }),
                ),
                FeeApplicableRange: Type.Optional(
                  Type.Object(
                    {
                      MaximumAmount: Type.Optional(
                        Type.String({
                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                          description:
                            'Maximum Amount on which fee is applicable (where it is expressed as an amount)',
                        }),
                      ),
                      MaximumRate: Type.Optional(
                        Type.String({
                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                          description:
                            'Maximum rate on which fee/charge is applicable(where it is expressed as an rate)',
                        }),
                      ),
                      MinimumAmount: Type.Optional(
                        Type.String({
                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                          description:
                            'Minimum Amount on which fee/charge is applicable (where it is expressed as an amount)',
                        }),
                      ),
                      MinimumRate: Type.Optional(
                        Type.String({
                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                          description:
                            'Minimum rate on which fee/charge is applicable(where it is expressed as an rate)',
                        }),
                      ),
                    },
                    {
                      additionalProperties: false,
                      description: 'Range or amounts or rates for which the fee/charge applies',
                    },
                  ),
                ),
                FeeCategory: Type.Union([Type.Literal('Other'), Type.Literal('Servicing')], {
                  description: 'Categorisation of fees and charges into standard categories.',
                }),
                FeeChargeCap: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        CappingPeriod: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('AcademicTerm'),
                              Type.Literal('Day'),
                              Type.Literal('Half Year'),
                              Type.Literal('Month'),
                              Type.Literal('Quarter'),
                              Type.Literal('Week'),
                              Type.Literal('Year'),
                            ],
                            {
                              description:
                                'Period e.g. day, week, month etc. for which the fee/charge is capped',
                            },
                          ),
                        ),
                        FeeCapAmount: Type.Optional(
                          Type.String({
                            pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                            description:
                              'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                          }),
                        ),
                        FeeCapOccurrence: Type.Optional(
                          Type.Number({
                            description:
                              'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                          }),
                        ),
                        FeeType: Type.Array(
                          Type.Union(
                            [
                              Type.Literal('ServiceCAccountFee'),
                              Type.Literal('ServiceCAccountFeeMonthly'),
                              Type.Literal('ServiceCOther'),
                              Type.Literal('Other'),
                            ],
                            { description: 'Fee/charge type which is being capped' },
                          ),
                          { minItems: 1, description: 'Fee/charge type which is being capped' },
                        ),
                        MinMaxType: Type.Union([Type.Literal('Minimum'), Type.Literal('Maximum')], {
                          description:
                            'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                        }),
                        Notes: Type.Optional(
                          Type.Array(
                            Type.String({
                              minLength: 1,
                              maxLength: 2000,
                              description: 'maxLength 2000 text',
                            }),
                            {
                              description: 'Free text for adding  extra details for fee charge cap',
                            },
                          ),
                        ),
                        OtherFeeType: Type.Optional(
                          Type.Array(
                            Type.Object(
                              {
                                Code: Type.Optional(
                                  Type.String({
                                    pattern: '^\\w{0,4}$',
                                    minLength: 0,
                                    maxLength: 4,
                                    description:
                                      'The four letter Mnemonic used within an XML file to identify a code',
                                  }),
                                ),
                                Description: Type.String({
                                  minLength: 1,
                                  maxLength: 350,
                                  description: 'Description to describe the purpose of the code',
                                }),
                                Name: Type.String({
                                  minLength: 1,
                                  maxLength: 70,
                                  description: 'Long name associated with the code',
                                }),
                              },
                              {
                                description:
                                  'Other fee type code which is not available in the standard code set',
                              },
                            ),
                            {
                              description:
                                'Other fee type code which is not available in the standard code set',
                            },
                          ),
                        ),
                      },
                      {
                        description:
                          'Details about any caps (maximum charges) that apply to a particular fee/charge',
                      },
                    ),
                    {
                      description:
                        'Details about any caps (maximum charges) that apply to a particular fee/charge',
                    },
                  ),
                ),
                FeeRate: Type.Optional(
                  Type.String({
                    pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                    description:
                      'Rate charged for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                  }),
                ),
                FeeRateType: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('LinkedBaseRate'),
                      Type.Literal('Gross'),
                      Type.Literal('Net'),
                      Type.Literal('Other'),
                    ],
                    {
                      description:
                        'Rate type for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                    },
                  ),
                ),
                FeeType: Type.Union(
                  [
                    Type.Literal('ServiceCAccountFee'),
                    Type.Literal('ServiceCAccountFeeMonthly'),
                    Type.Literal('ServiceCOther'),
                    Type.Literal('Other'),
                  ],
                  { description: 'Fee/Charge Type' },
                ),
                Notes: Type.Optional(
                  Type.Array(
                    Type.String({
                      minLength: 1,
                      maxLength: 2000,
                      description: 'maxLength 2000 text',
                    }),
                    {
                      description:
                        'Optional additional notes to supplement the fee/charge details.',
                    },
                  ),
                ),
                OtherApplicationFrequency: Type.Optional(
                  Type.Object(
                    {
                      Code: Type.Optional(
                        Type.String({
                          pattern: '^\\w{0,4}$',
                          minLength: 0,
                          maxLength: 4,
                          description:
                            'The four letter Mnemonic used within an XML file to identify a code',
                        }),
                      ),
                      Description: Type.String({
                        minLength: 1,
                        maxLength: 350,
                        description: 'Description to describe the purpose of the code',
                      }),
                      Name: Type.String({
                        minLength: 1,
                        maxLength: 70,
                        description: 'Long name associated with the code',
                      }),
                    },
                    {
                      additionalProperties: false,
                      description:
                        'Other application frequencies not covered in the standard code list',
                    },
                  ),
                ),
                OtherCalculationFrequency: Type.Optional(
                  Type.Object(
                    {
                      Code: Type.Optional(
                        Type.String({
                          pattern: '^\\w{0,4}$',
                          minLength: 0,
                          maxLength: 4,
                          description:
                            'The four letter Mnemonic used within an XML file to identify a code',
                        }),
                      ),
                      Description: Type.String({
                        minLength: 1,
                        maxLength: 350,
                        description: 'Description to describe the purpose of the code',
                      }),
                      Name: Type.String({
                        minLength: 1,
                        maxLength: 70,
                        description: 'Long name associated with the code',
                      }),
                    },
                    {
                      additionalProperties: false,
                      description:
                        'Other calculation frequency which is not available in standard code set.',
                    },
                  ),
                ),
                OtherFeeCategoryType: Type.Optional(
                  Type.Object(
                    {
                      Code: Type.Optional(
                        Type.String({
                          pattern: '^\\w{0,4}$',
                          minLength: 0,
                          maxLength: 4,
                          description:
                            'The four letter Mnemonic used within an XML file to identify a code',
                        }),
                      ),
                      Description: Type.String({
                        minLength: 1,
                        maxLength: 350,
                        description: 'Description to describe the purpose of the code',
                      }),
                      Name: Type.String({
                        minLength: 1,
                        maxLength: 70,
                        description: 'Long name associated with the code',
                      }),
                    },
                    { additionalProperties: false },
                  ),
                ),
                OtherFeeRateType: Type.Optional(
                  Type.Object(
                    {
                      Code: Type.Optional(
                        Type.String({
                          pattern: '^\\w{0,4}$',
                          minLength: 0,
                          maxLength: 4,
                          description:
                            'The four letter Mnemonic used within an XML file to identify a code',
                        }),
                      ),
                      Description: Type.String({
                        minLength: 1,
                        maxLength: 350,
                        description: 'Description to describe the purpose of the code',
                      }),
                      Name: Type.String({
                        minLength: 1,
                        maxLength: 70,
                        description: 'Long name associated with the code',
                      }),
                    },
                    {
                      additionalProperties: false,
                      description:
                        'Other fee rate type which is not available in the standard code set',
                    },
                  ),
                ),
                OtherFeeType: Type.Optional(
                  Type.Object(
                    {
                      Code: Type.Optional(
                        Type.String({
                          pattern: '^\\w{0,4}$',
                          minLength: 0,
                          maxLength: 4,
                          description:
                            'The four letter Mnemonic used within an XML file to identify a code',
                        }),
                      ),
                      Description: Type.String({
                        minLength: 1,
                        maxLength: 350,
                        description: 'Description to describe the purpose of the code',
                      }),
                      FeeCategory: Type.Union([Type.Literal('Other'), Type.Literal('Servicing')], {
                        description: 'Categorisation of fees and charges into standard categories.',
                      }),
                      Name: Type.String({
                        minLength: 1,
                        maxLength: 70,
                        description: 'Long name associated with the code',
                      }),
                    },
                    {
                      additionalProperties: false,
                      description:
                        'Other Fee/charge type which is not available in the standard code set',
                    },
                  ),
                ),
              },
              { description: 'Other fees/charges details' },
            ),
            { minItems: 1, description: 'Other fees/charges details' },
          ),
        },
        {
          additionalProperties: false,
          description:
            'Contains details of fees and charges which are not associated with either borrowing or features/benefits',
        },
      ),
    ),
    Overdraft: Type.Optional(
      Type.Object(
        {
          Notes: Type.Optional(
            Type.Array(
              Type.String({ minLength: 1, maxLength: 2000, description: 'maxLength 2000 text' }),
              { description: 'Associated Notes about the overdraft rates' },
            ),
          ),
          OverdraftTierBandSet: Type.Array(
            Type.Object(
              {
                AuthorisedIndicator: Type.Optional(
                  Type.Boolean({
                    description: 'Indicates if the Overdraft is authorised (Y) or unauthorised (N)',
                  }),
                ),
                BufferAmount: Type.Optional(
                  Type.String({
                    pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                    description:
                      'When a customer exceeds their credit limit, a financial institution will not charge the customer unauthorised overdraft charges if they do not exceed by more than the buffer amount. Note: Authorised overdraft charges may still apply.',
                  }),
                ),
                Identification: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 35,
                    description:
                      'Unique and unambiguous identification of a  Tier Band for a overdraft product.',
                  }),
                ),
                Notes: Type.Optional(
                  Type.Array(
                    Type.String({
                      minLength: 1,
                      maxLength: 2000,
                      description: 'maxLength 2000 text',
                    }),
                    {
                      description:
                        'Optional additional notes to supplement the overdraft Tier Band Set details',
                    },
                  ),
                ),
                OverdraftFeesCharges: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        OverdraftFeeChargeCap: Type.Optional(
                          Type.Array(
                            Type.Object(
                              {
                                CappingPeriod: Type.Optional(
                                  Type.Union(
                                    [
                                      Type.Literal('AcademicTerm'),
                                      Type.Literal('Day'),
                                      Type.Literal('Half Year'),
                                      Type.Literal('Month'),
                                      Type.Literal('Quarter'),
                                      Type.Literal('Week'),
                                      Type.Literal('Year'),
                                    ],
                                    {
                                      description:
                                        'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                    },
                                  ),
                                ),
                                FeeCapAmount: Type.Optional(
                                  Type.String({
                                    pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                    description: 'Cap amount charged for a fee/charge',
                                  }),
                                ),
                                FeeCapOccurrence: Type.Optional(
                                  Type.Number({
                                    description:
                                      'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                  }),
                                ),
                                FeeType: Type.Array(
                                  Type.Union(
                                    [
                                      Type.Literal('ArrangedOverdraft'),
                                      Type.Literal('EmergencyBorrowing'),
                                      Type.Literal('BorrowingItem'),
                                      Type.Literal('OverdraftRenewal'),
                                      Type.Literal('AnnualReview'),
                                      Type.Literal('OverdraftSetup'),
                                      Type.Literal('Surcharge'),
                                      Type.Literal('TempOverdraft'),
                                      Type.Literal('UnauthorisedBorrowing'),
                                      Type.Literal('UnauthorisedPaidTrans'),
                                      Type.Literal('Other'),
                                      Type.Literal('UnauthorisedUnpaidTrans'),
                                    ],
                                    { description: 'Overdraft fee type' },
                                  ),
                                  {
                                    minItems: 1,
                                    description: 'Fee/charge type which is being capped',
                                  },
                                ),
                                MinMaxType: Type.Union(
                                  [Type.Literal('Minimum'), Type.Literal('Maximum')],
                                  {
                                    description:
                                      'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                  },
                                ),
                                Notes: Type.Optional(
                                  Type.Array(
                                    Type.String({
                                      minLength: 1,
                                      maxLength: 2000,
                                      description: 'maxLength 2000 text',
                                    }),
                                    { description: 'Notes related to Overdraft fee charge cap' },
                                  ),
                                ),
                                OtherFeeType: Type.Optional(
                                  Type.Array(
                                    Type.Object(
                                      {
                                        Code: Type.Optional(
                                          Type.String({
                                            pattern: '^\\w{0,4}$',
                                            minLength: 0,
                                            maxLength: 4,
                                            description:
                                              'The four letter Mnemonic used within an XML file to identify a code',
                                          }),
                                        ),
                                        Description: Type.String({
                                          minLength: 1,
                                          maxLength: 350,
                                          description:
                                            'Description to describe the purpose of the code',
                                        }),
                                        Name: Type.String({
                                          minLength: 1,
                                          maxLength: 70,
                                          description: 'Long name associated with the code',
                                        }),
                                      },
                                      {
                                        description:
                                          'Other fee type code which is not available in the standard code set',
                                      },
                                    ),
                                    {
                                      description:
                                        'Other fee type code which is not available in the standard code set',
                                    },
                                  ),
                                ),
                                OverdraftControlIndicator: Type.Optional(
                                  Type.Boolean({
                                    description:
                                      'Specifies for the overdraft control feature/benefit',
                                  }),
                                ),
                              },
                              {
                                description:
                                  'Details about any caps (maximum charges) that apply to a particular fee/charge',
                              },
                            ),
                            {
                              description:
                                'Details about any caps (maximum charges) that apply to a particular fee/charge',
                            },
                          ),
                        ),
                        OverdraftFeeChargeDetail: Type.Array(
                          Type.Object(
                            {
                              ApplicationFrequency: Type.Union(
                                [
                                  Type.Literal('AccountClosing'),
                                  Type.Literal('AccountOpening'),
                                  Type.Literal('AcademicTerm'),
                                  Type.Literal('ChargingPeriod'),
                                  Type.Literal('Daily'),
                                  Type.Literal('PerItem'),
                                  Type.Literal('Monthly'),
                                  Type.Literal('OnAccountAnniversary'),
                                  Type.Literal('Other'),
                                  Type.Literal('PerHour'),
                                  Type.Literal('PerOccurrence'),
                                  Type.Literal('PerSheet'),
                                  Type.Literal('PerTransaction'),
                                  Type.Literal('PerTransactionAmount'),
                                  Type.Literal('PerTransactionPercentage'),
                                  Type.Literal('Quarterly'),
                                  Type.Literal('SixMonthly'),
                                  Type.Literal('StatementMonthly'),
                                  Type.Literal('Weekly'),
                                  Type.Literal('Yearly'),
                                ],
                                {
                                  description:
                                    'Frequency at which the overdraft charge is applied to the account',
                                },
                              ),
                              CalculationFrequency: Type.Optional(
                                Type.Union(
                                  [
                                    Type.Literal('AccountClosing'),
                                    Type.Literal('AccountOpening'),
                                    Type.Literal('AcademicTerm'),
                                    Type.Literal('ChargingPeriod'),
                                    Type.Literal('Daily'),
                                    Type.Literal('PerItem'),
                                    Type.Literal('Monthly'),
                                    Type.Literal('OnAccountAnniversary'),
                                    Type.Literal('Other'),
                                    Type.Literal('PerHour'),
                                    Type.Literal('PerOccurrence'),
                                    Type.Literal('PerSheet'),
                                    Type.Literal('PerTransaction'),
                                    Type.Literal('PerTransactionAmount'),
                                    Type.Literal('PerTransactionPercentage'),
                                    Type.Literal('Quarterly'),
                                    Type.Literal('SixMonthly'),
                                    Type.Literal('StatementMonthly'),
                                    Type.Literal('Weekly'),
                                    Type.Literal('Yearly'),
                                  ],
                                  {
                                    description:
                                      'How often is the overdraft fee/charge calculated for the account.',
                                  },
                                ),
                              ),
                              FeeAmount: Type.Optional(
                                Type.String({
                                  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                  description:
                                    'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                                }),
                              ),
                              FeeRate: Type.Optional(
                                Type.String({
                                  pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                  description:
                                    'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                }),
                              ),
                              FeeRateType: Type.Optional(
                                Type.Union(
                                  [
                                    Type.Literal('LinkedBaseRate'),
                                    Type.Literal('Gross'),
                                    Type.Literal('Net'),
                                    Type.Literal('Other'),
                                  ],
                                  {
                                    description:
                                      'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                  },
                                ),
                              ),
                              FeeType: Type.Union(
                                [
                                  Type.Literal('ArrangedOverdraft'),
                                  Type.Literal('EmergencyBorrowing'),
                                  Type.Literal('BorrowingItem'),
                                  Type.Literal('OverdraftRenewal'),
                                  Type.Literal('AnnualReview'),
                                  Type.Literal('OverdraftSetup'),
                                  Type.Literal('Surcharge'),
                                  Type.Literal('TempOverdraft'),
                                  Type.Literal('UnauthorisedBorrowing'),
                                  Type.Literal('UnauthorisedPaidTrans'),
                                  Type.Literal('Other'),
                                  Type.Literal('UnauthorisedUnpaidTrans'),
                                ],
                                { description: 'Overdraft fee type' },
                              ),
                              IncrementalBorrowingAmount: Type.Optional(
                                Type.String({
                                  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                  description:
                                    'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                                }),
                              ),
                              Notes: Type.Optional(
                                Type.Array(
                                  Type.String({
                                    minLength: 1,
                                    maxLength: 2000,
                                    description: 'maxLength 2000 text',
                                  }),
                                  {
                                    description:
                                      'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                  },
                                ),
                              ),
                              OtherApplicationFrequency: Type.Optional(
                                Type.Object(
                                  {
                                    Code: Type.Optional(
                                      Type.String({
                                        pattern: '^\\w{0,4}$',
                                        minLength: 0,
                                        maxLength: 4,
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Description: Type.String({
                                      minLength: 1,
                                      maxLength: 350,
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                    Name: Type.String({
                                      minLength: 1,
                                      maxLength: 70,
                                      description: 'Long name associated with the code',
                                    }),
                                  },
                                  {
                                    additionalProperties: false,
                                    description:
                                      'Other application frequencies that are not available in the standard code list',
                                  },
                                ),
                              ),
                              OtherCalculationFrequency: Type.Optional(
                                Type.Object(
                                  {
                                    Code: Type.Optional(
                                      Type.String({
                                        pattern: '^\\w{0,4}$',
                                        minLength: 0,
                                        maxLength: 4,
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Description: Type.String({
                                      minLength: 1,
                                      maxLength: 350,
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                    Name: Type.String({
                                      minLength: 1,
                                      maxLength: 70,
                                      description: 'Long name associated with the code',
                                    }),
                                  },
                                  {
                                    additionalProperties: false,
                                    description:
                                      'Other calculation frequency which is not available in the standard code set.',
                                  },
                                ),
                              ),
                              OtherFeeRateType: Type.Optional(
                                Type.Object(
                                  {
                                    Code: Type.Optional(
                                      Type.String({
                                        pattern: '^\\w{0,4}$',
                                        minLength: 0,
                                        maxLength: 4,
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Description: Type.String({
                                      minLength: 1,
                                      maxLength: 350,
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                    Name: Type.String({
                                      minLength: 1,
                                      maxLength: 70,
                                      description: 'Long name associated with the code',
                                    }),
                                  },
                                  {
                                    additionalProperties: false,
                                    description:
                                      'Other fee rate type code which is not available in the standard code set',
                                  },
                                ),
                              ),
                              OtherFeeType: Type.Optional(
                                Type.Object(
                                  {
                                    Code: Type.Optional(
                                      Type.String({
                                        pattern: '^\\w{0,4}$',
                                        minLength: 0,
                                        maxLength: 4,
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Description: Type.String({
                                      minLength: 1,
                                      maxLength: 350,
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                    Name: Type.String({
                                      minLength: 1,
                                      maxLength: 70,
                                      description: 'Long name associated with the code',
                                    }),
                                  },
                                  {
                                    additionalProperties: false,
                                    description:
                                      'Other Fee type which is not available in the standard code set',
                                  },
                                ),
                              ),
                              OverdraftControlIndicator: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Specifies for the overdraft control feature/benefit',
                                }),
                              ),
                              OverdraftFeeChargeCap: Type.Optional(
                                Type.Object(
                                  {
                                    CappingPeriod: Type.Optional(
                                      Type.Union(
                                        [
                                          Type.Literal('AcademicTerm'),
                                          Type.Literal('Day'),
                                          Type.Literal('Half Year'),
                                          Type.Literal('Month'),
                                          Type.Literal('Quarter'),
                                          Type.Literal('Week'),
                                          Type.Literal('Year'),
                                        ],
                                        {
                                          description:
                                            'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                        },
                                      ),
                                    ),
                                    FeeCapAmount: Type.Optional(
                                      Type.String({
                                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                        description: 'Cap amount charged for a fee/charge',
                                      }),
                                    ),
                                    FeeCapOccurrence: Type.Optional(
                                      Type.Number({
                                        description:
                                          'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                      }),
                                    ),
                                    FeeType: Type.Array(
                                      Type.Union(
                                        [
                                          Type.Literal('ArrangedOverdraft'),
                                          Type.Literal('EmergencyBorrowing'),
                                          Type.Literal('BorrowingItem'),
                                          Type.Literal('OverdraftRenewal'),
                                          Type.Literal('AnnualReview'),
                                          Type.Literal('OverdraftSetup'),
                                          Type.Literal('Surcharge'),
                                          Type.Literal('TempOverdraft'),
                                          Type.Literal('UnauthorisedBorrowing'),
                                          Type.Literal('UnauthorisedPaidTrans'),
                                          Type.Literal('Other'),
                                          Type.Literal('UnauthorisedUnpaidTrans'),
                                        ],
                                        { description: 'Overdraft fee type' },
                                      ),
                                      {
                                        minItems: 1,
                                        description: 'Fee/charge type which is being capped',
                                      },
                                    ),
                                    MinMaxType: Type.Union(
                                      [Type.Literal('Minimum'), Type.Literal('Maximum')],
                                      {
                                        description:
                                          'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                      },
                                    ),
                                    Notes: Type.Optional(
                                      Type.Array(
                                        Type.String({
                                          minLength: 1,
                                          maxLength: 2000,
                                          description: 'maxLength 2000 text',
                                        }),
                                        {
                                          description: 'Notes related to Overdraft fee charge cap',
                                        },
                                      ),
                                    ),
                                    OtherFeeType: Type.Optional(
                                      Type.Array(
                                        Type.Object(
                                          {
                                            Code: Type.Optional(
                                              Type.String({
                                                pattern: '^\\w{0,4}$',
                                                minLength: 0,
                                                maxLength: 4,
                                                description:
                                                  'The four letter Mnemonic used within an XML file to identify a code',
                                              }),
                                            ),
                                            Description: Type.String({
                                              minLength: 1,
                                              maxLength: 350,
                                              description:
                                                'Description to describe the purpose of the code',
                                            }),
                                            Name: Type.String({
                                              minLength: 1,
                                              maxLength: 70,
                                              description: 'Long name associated with the code',
                                            }),
                                          },
                                          {
                                            description:
                                              'Other fee type code which is not available in the standard code set',
                                          },
                                        ),
                                        {
                                          description:
                                            'Other fee type code which is not available in the standard code set',
                                        },
                                      ),
                                    ),
                                    OverdraftControlIndicator: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          'Specifies for the overdraft control feature/benefit',
                                      }),
                                    ),
                                  },
                                  {
                                    additionalProperties: false,
                                    description:
                                      'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                  },
                                ),
                              ),
                            },
                            { description: 'Details about the fees/charges' },
                          ),
                          { minItems: 1, description: 'Details about the fees/charges' },
                        ),
                      },
                      { description: 'Overdraft fees and charges details' },
                    ),
                    { description: 'Overdraft fees and charges details' },
                  ),
                ),
                OverdraftTierBand: Type.Array(
                  Type.Object(
                    {
                      BankGuaranteedIndicator: Type.Optional(
                        Type.Boolean({
                          description:
                            'Indicates that a bank provides the overdraft limit up to TierValueMIn to all customers automatically',
                        }),
                      ),
                      EAR: Type.Optional(
                        Type.String({
                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                          description:
                            'EAR means Effective Annual Rate and/or Equivalent Annual Rate (frequently\nused interchangeably), being the actual annual interest rate of an Overdraft.',
                        }),
                      ),
                      Identification: Type.Optional(
                        Type.String({
                          minLength: 1,
                          maxLength: 35,
                          description:
                            'Unique and unambiguous identification of a  Tier Band for a overdraft.',
                        }),
                      ),
                      Notes: Type.Optional(
                        Type.Array(
                          Type.String({
                            minLength: 1,
                            maxLength: 2000,
                            description: 'maxLength 2000 text',
                          }),
                          {
                            description:
                              'Optional additional notes to supplement the Tier/band details',
                          },
                        ),
                      ),
                      OverdraftFeesCharges: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              OverdraftFeeChargeCap: Type.Optional(
                                Type.Array(
                                  Type.Object(
                                    {
                                      CappingPeriod: Type.Optional(
                                        Type.Union(
                                          [
                                            Type.Literal('AcademicTerm'),
                                            Type.Literal('Day'),
                                            Type.Literal('Half Year'),
                                            Type.Literal('Month'),
                                            Type.Literal('Quarter'),
                                            Type.Literal('Week'),
                                            Type.Literal('Year'),
                                          ],
                                          {
                                            description:
                                              'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                          },
                                        ),
                                      ),
                                      FeeCapAmount: Type.Optional(
                                        Type.String({
                                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                          description: 'Cap amount charged for a fee/charge',
                                        }),
                                      ),
                                      FeeCapOccurrence: Type.Optional(
                                        Type.Number({
                                          description:
                                            'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                        }),
                                      ),
                                      FeeType: Type.Array(
                                        Type.Union(
                                          [
                                            Type.Literal('ArrangedOverdraft'),
                                            Type.Literal('EmergencyBorrowing'),
                                            Type.Literal('BorrowingItem'),
                                            Type.Literal('OverdraftRenewal'),
                                            Type.Literal('AnnualReview'),
                                            Type.Literal('OverdraftSetup'),
                                            Type.Literal('Surcharge'),
                                            Type.Literal('TempOverdraft'),
                                            Type.Literal('UnauthorisedBorrowing'),
                                            Type.Literal('UnauthorisedPaidTrans'),
                                            Type.Literal('Other'),
                                            Type.Literal('UnauthorisedUnpaidTrans'),
                                          ],
                                          { description: 'Overdraft fee type' },
                                        ),
                                        {
                                          minItems: 1,
                                          description: 'Fee/charge type which is being capped',
                                        },
                                      ),
                                      MinMaxType: Type.Union(
                                        [Type.Literal('Minimum'), Type.Literal('Maximum')],
                                        {
                                          description:
                                            'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                        },
                                      ),
                                      Notes: Type.Optional(
                                        Type.Array(
                                          Type.String({
                                            minLength: 1,
                                            maxLength: 2000,
                                            description: 'maxLength 2000 text',
                                          }),
                                          {
                                            description:
                                              'Notes related to Overdraft fee charge cap',
                                          },
                                        ),
                                      ),
                                      OtherFeeType: Type.Optional(
                                        Type.Array(
                                          Type.Object(
                                            {
                                              Code: Type.Optional(
                                                Type.String({
                                                  pattern: '^\\w{0,4}$',
                                                  minLength: 0,
                                                  maxLength: 4,
                                                  description:
                                                    'The four letter Mnemonic used within an XML file to identify a code',
                                                }),
                                              ),
                                              Description: Type.String({
                                                minLength: 1,
                                                maxLength: 350,
                                                description:
                                                  'Description to describe the purpose of the code',
                                              }),
                                              Name: Type.String({
                                                minLength: 1,
                                                maxLength: 70,
                                                description: 'Long name associated with the code',
                                              }),
                                            },
                                            {
                                              description:
                                                'Other fee type code which is not available in the standard code set',
                                            },
                                          ),
                                          {
                                            description:
                                              'Other fee type code which is not available in the standard code set',
                                          },
                                        ),
                                      ),
                                      OverdraftControlIndicator: Type.Optional(
                                        Type.Boolean({
                                          description:
                                            'Specifies for the overdraft control feature/benefit',
                                        }),
                                      ),
                                    },
                                    {
                                      description:
                                        'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                    },
                                  ),
                                  {
                                    description:
                                      'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                  },
                                ),
                              ),
                              OverdraftFeeChargeDetail: Type.Array(
                                Type.Object(
                                  {
                                    ApplicationFrequency: Type.Union(
                                      [
                                        Type.Literal('AccountClosing'),
                                        Type.Literal('AccountOpening'),
                                        Type.Literal('AcademicTerm'),
                                        Type.Literal('ChargingPeriod'),
                                        Type.Literal('Daily'),
                                        Type.Literal('PerItem'),
                                        Type.Literal('Monthly'),
                                        Type.Literal('OnAccountAnniversary'),
                                        Type.Literal('Other'),
                                        Type.Literal('PerHour'),
                                        Type.Literal('PerOccurrence'),
                                        Type.Literal('PerSheet'),
                                        Type.Literal('PerTransaction'),
                                        Type.Literal('PerTransactionAmount'),
                                        Type.Literal('PerTransactionPercentage'),
                                        Type.Literal('Quarterly'),
                                        Type.Literal('SixMonthly'),
                                        Type.Literal('StatementMonthly'),
                                        Type.Literal('Weekly'),
                                        Type.Literal('Yearly'),
                                      ],
                                      {
                                        description:
                                          'Frequency at which the overdraft charge is applied to the account',
                                      },
                                    ),
                                    CalculationFrequency: Type.Optional(
                                      Type.Union(
                                        [
                                          Type.Literal('AccountClosing'),
                                          Type.Literal('AccountOpening'),
                                          Type.Literal('AcademicTerm'),
                                          Type.Literal('ChargingPeriod'),
                                          Type.Literal('Daily'),
                                          Type.Literal('PerItem'),
                                          Type.Literal('Monthly'),
                                          Type.Literal('OnAccountAnniversary'),
                                          Type.Literal('Other'),
                                          Type.Literal('PerHour'),
                                          Type.Literal('PerOccurrence'),
                                          Type.Literal('PerSheet'),
                                          Type.Literal('PerTransaction'),
                                          Type.Literal('PerTransactionAmount'),
                                          Type.Literal('PerTransactionPercentage'),
                                          Type.Literal('Quarterly'),
                                          Type.Literal('SixMonthly'),
                                          Type.Literal('StatementMonthly'),
                                          Type.Literal('Weekly'),
                                          Type.Literal('Yearly'),
                                        ],
                                        {
                                          description:
                                            'How often is the overdraft fee/charge calculated for the account.',
                                        },
                                      ),
                                    ),
                                    FeeAmount: Type.Optional(
                                      Type.String({
                                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                        description:
                                          'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                                      }),
                                    ),
                                    FeeRate: Type.Optional(
                                      Type.String({
                                        pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                        description:
                                          'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                      }),
                                    ),
                                    FeeRateType: Type.Optional(
                                      Type.Union(
                                        [
                                          Type.Literal('LinkedBaseRate'),
                                          Type.Literal('Gross'),
                                          Type.Literal('Net'),
                                          Type.Literal('Other'),
                                        ],
                                        {
                                          description:
                                            'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                        },
                                      ),
                                    ),
                                    FeeType: Type.Union(
                                      [
                                        Type.Literal('ArrangedOverdraft'),
                                        Type.Literal('EmergencyBorrowing'),
                                        Type.Literal('BorrowingItem'),
                                        Type.Literal('OverdraftRenewal'),
                                        Type.Literal('AnnualReview'),
                                        Type.Literal('OverdraftSetup'),
                                        Type.Literal('Surcharge'),
                                        Type.Literal('TempOverdraft'),
                                        Type.Literal('UnauthorisedBorrowing'),
                                        Type.Literal('UnauthorisedPaidTrans'),
                                        Type.Literal('Other'),
                                        Type.Literal('UnauthorisedUnpaidTrans'),
                                      ],
                                      { description: 'Overdraft fee type' },
                                    ),
                                    IncrementalBorrowingAmount: Type.Optional(
                                      Type.String({
                                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                        description:
                                          'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                                      }),
                                    ),
                                    Notes: Type.Optional(
                                      Type.Array(
                                        Type.String({
                                          minLength: 1,
                                          maxLength: 2000,
                                          description: 'maxLength 2000 text',
                                        }),
                                        {
                                          description:
                                            'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                        },
                                      ),
                                    ),
                                    OtherApplicationFrequency: Type.Optional(
                                      Type.Object(
                                        {
                                          Code: Type.Optional(
                                            Type.String({
                                              pattern: '^\\w{0,4}$',
                                              minLength: 0,
                                              maxLength: 4,
                                              description:
                                                'The four letter Mnemonic used within an XML file to identify a code',
                                            }),
                                          ),
                                          Description: Type.String({
                                            minLength: 1,
                                            maxLength: 350,
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                          Name: Type.String({
                                            minLength: 1,
                                            maxLength: 70,
                                            description: 'Long name associated with the code',
                                          }),
                                        },
                                        {
                                          additionalProperties: false,
                                          description:
                                            'Other application frequencies that are not available in the standard code list',
                                        },
                                      ),
                                    ),
                                    OtherCalculationFrequency: Type.Optional(
                                      Type.Object(
                                        {
                                          Code: Type.Optional(
                                            Type.String({
                                              pattern: '^\\w{0,4}$',
                                              minLength: 0,
                                              maxLength: 4,
                                              description:
                                                'The four letter Mnemonic used within an XML file to identify a code',
                                            }),
                                          ),
                                          Description: Type.String({
                                            minLength: 1,
                                            maxLength: 350,
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                          Name: Type.String({
                                            minLength: 1,
                                            maxLength: 70,
                                            description: 'Long name associated with the code',
                                          }),
                                        },
                                        {
                                          additionalProperties: false,
                                          description:
                                            'Other calculation frequency which is not available in the standard code set.',
                                        },
                                      ),
                                    ),
                                    OtherFeeRateType: Type.Optional(
                                      Type.Object(
                                        {
                                          Code: Type.Optional(
                                            Type.String({
                                              pattern: '^\\w{0,4}$',
                                              minLength: 0,
                                              maxLength: 4,
                                              description:
                                                'The four letter Mnemonic used within an XML file to identify a code',
                                            }),
                                          ),
                                          Description: Type.String({
                                            minLength: 1,
                                            maxLength: 350,
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                          Name: Type.String({
                                            minLength: 1,
                                            maxLength: 70,
                                            description: 'Long name associated with the code',
                                          }),
                                        },
                                        {
                                          additionalProperties: false,
                                          description:
                                            'Other fee rate type code which is not available in the standard code set',
                                        },
                                      ),
                                    ),
                                    OtherFeeType: Type.Optional(
                                      Type.Object(
                                        {
                                          Code: Type.Optional(
                                            Type.String({
                                              pattern: '^\\w{0,4}$',
                                              minLength: 0,
                                              maxLength: 4,
                                              description:
                                                'The four letter Mnemonic used within an XML file to identify a code',
                                            }),
                                          ),
                                          Description: Type.String({
                                            minLength: 1,
                                            maxLength: 350,
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                          Name: Type.String({
                                            minLength: 1,
                                            maxLength: 70,
                                            description: 'Long name associated with the code',
                                          }),
                                        },
                                        {
                                          additionalProperties: false,
                                          description:
                                            'Other Fee type which is not available in the standard code set',
                                        },
                                      ),
                                    ),
                                    OverdraftControlIndicator: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          'Specifies for the overdraft control feature/benefit',
                                      }),
                                    ),
                                    OverdraftFeeChargeCap: Type.Optional(
                                      Type.Object(
                                        {
                                          CappingPeriod: Type.Optional(
                                            Type.Union(
                                              [
                                                Type.Literal('AcademicTerm'),
                                                Type.Literal('Day'),
                                                Type.Literal('Half Year'),
                                                Type.Literal('Month'),
                                                Type.Literal('Quarter'),
                                                Type.Literal('Week'),
                                                Type.Literal('Year'),
                                              ],
                                              {
                                                description:
                                                  'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                              },
                                            ),
                                          ),
                                          FeeCapAmount: Type.Optional(
                                            Type.String({
                                              pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                              description: 'Cap amount charged for a fee/charge',
                                            }),
                                          ),
                                          FeeCapOccurrence: Type.Optional(
                                            Type.Number({
                                              description:
                                                'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                            }),
                                          ),
                                          FeeType: Type.Array(
                                            Type.Union(
                                              [
                                                Type.Literal('ArrangedOverdraft'),
                                                Type.Literal('EmergencyBorrowing'),
                                                Type.Literal('BorrowingItem'),
                                                Type.Literal('OverdraftRenewal'),
                                                Type.Literal('AnnualReview'),
                                                Type.Literal('OverdraftSetup'),
                                                Type.Literal('Surcharge'),
                                                Type.Literal('TempOverdraft'),
                                                Type.Literal('UnauthorisedBorrowing'),
                                                Type.Literal('UnauthorisedPaidTrans'),
                                                Type.Literal('Other'),
                                                Type.Literal('UnauthorisedUnpaidTrans'),
                                              ],
                                              { description: 'Overdraft fee type' },
                                            ),
                                            {
                                              minItems: 1,
                                              description: 'Fee/charge type which is being capped',
                                            },
                                          ),
                                          MinMaxType: Type.Union(
                                            [Type.Literal('Minimum'), Type.Literal('Maximum')],
                                            {
                                              description:
                                                'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                            },
                                          ),
                                          Notes: Type.Optional(
                                            Type.Array(
                                              Type.String({
                                                minLength: 1,
                                                maxLength: 2000,
                                                description: 'maxLength 2000 text',
                                              }),
                                              {
                                                description:
                                                  'Notes related to Overdraft fee charge cap',
                                              },
                                            ),
                                          ),
                                          OtherFeeType: Type.Optional(
                                            Type.Array(
                                              Type.Object(
                                                {
                                                  Code: Type.Optional(
                                                    Type.String({
                                                      pattern: '^\\w{0,4}$',
                                                      minLength: 0,
                                                      maxLength: 4,
                                                      description:
                                                        'The four letter Mnemonic used within an XML file to identify a code',
                                                    }),
                                                  ),
                                                  Description: Type.String({
                                                    minLength: 1,
                                                    maxLength: 350,
                                                    description:
                                                      'Description to describe the purpose of the code',
                                                  }),
                                                  Name: Type.String({
                                                    minLength: 1,
                                                    maxLength: 70,
                                                    description:
                                                      'Long name associated with the code',
                                                  }),
                                                },
                                                {
                                                  description:
                                                    'Other fee type code which is not available in the standard code set',
                                                },
                                              ),
                                              {
                                                description:
                                                  'Other fee type code which is not available in the standard code set',
                                              },
                                            ),
                                          ),
                                          OverdraftControlIndicator: Type.Optional(
                                            Type.Boolean({
                                              description:
                                                'Specifies for the overdraft control feature/benefit',
                                            }),
                                          ),
                                        },
                                        {
                                          additionalProperties: false,
                                          description:
                                            'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                        },
                                      ),
                                    ),
                                  },
                                  { description: 'Details about the fees/charges' },
                                ),
                                { minItems: 1, description: 'Details about the fees/charges' },
                              ),
                            },
                            { description: 'Overdraft fees and charges' },
                          ),
                          { description: 'Overdraft fees and charges' },
                        ),
                      ),
                      OverdraftInterestChargingCoverage: Type.Optional(
                        Type.Union([Type.Literal('Tiered'), Type.Literal('Whole')], {
                          description: 'Interest charged on whole amount or tiered/banded',
                        }),
                      ),
                      RepresentativeAPR: Type.Optional(
                        Type.String({
                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                          description:
                            'An annual percentage rate (APR) is the annual rate charged for borrowing or earned through an investment. APR is expressed as a percentage that represents the actual yearly cost of funds over the term of a loan. This includes any fees or additional costs associated with the transaction but does not take compounding into account.',
                        }),
                      ),
                      TierValueMax: Type.Optional(
                        Type.String({
                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                          description: 'Maximum value of Overdraft Tier/Band',
                        }),
                      ),
                      TierValueMin: Type.String({
                        pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                        description: 'Minimum value of Overdraft Tier/Band',
                      }),
                    },
                    { description: 'Provides overdraft details for a specific tier or band' },
                  ),
                  {
                    minItems: 1,
                    description: 'Provides overdraft details for a specific tier or band',
                  },
                ),
                OverdraftType: Type.Optional(
                  Type.Union(
                    [Type.Literal('Committed'), Type.Literal('OnDemand'), Type.Literal('Other')],
                    {
                      description:
                        "An overdraft can either be 'committed' which means that the facility cannot be withdrawn without reasonable notification before it's agreed end date, or 'on demand' which means that the financial institution can demand repayment at any point in time.",
                    },
                  ),
                ),
                TierBandMethod: Type.Union(
                  [Type.Literal('Tiered'), Type.Literal('Whole'), Type.Literal('Banded')],
                  {
                    description:
                      "The methodology of how overdraft is charged. It can be:\n'Whole'  Where the same charge/rate is applied to the entirety of the overdraft balance (where charges are applicable). \n'Tiered' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount tiers defined by the lending financial organisation\n'Banded' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount bands defined by a government organisation.",
                  },
                ),
              },
              { description: 'Tier band set details' },
            ),
            { minItems: 1, description: 'Tier band set details' },
          ),
        },
        {
          additionalProperties: false,
          description: 'Details about Overdraft rates, fees & charges',
        },
      ),
    ),
    ProductDetails: Type.Optional(
      Type.Object(
        {
          MonthlyMaximumCharge: Type.Optional(
            Type.String({
              pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
              description:
                'The maximum relevant charges that could accrue as defined fully in Part 7 of the CMA order',
            }),
          ),
          Notes: Type.Optional(
            Type.Array(
              Type.String({ minLength: 1, maxLength: 2000, description: 'maxLength 2000 text' }),
              { description: 'Optional additional notes to supplement the Core product details' },
            ),
          ),
          Segment: Type.Optional(
            Type.Array(
              Type.Union(
                [
                  Type.Literal('Basic'),
                  Type.Literal('BenefitAndReward'),
                  Type.Literal('CreditInterest'),
                  Type.Literal('Cashback'),
                  Type.Literal('General'),
                  Type.Literal('Graduate'),
                  Type.Literal('Other'),
                  Type.Literal('Overdraft'),
                  Type.Literal('Packaged'),
                  Type.Literal('Premium'),
                  Type.Literal('Reward'),
                  Type.Literal('Student'),
                  Type.Literal('YoungAdult'),
                  Type.Literal('Youth'),
                ],
                {
                  description:
                    'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\n\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to PCA products, they are segmented in relation to different markets that they wish to focus on. ',
                },
              ),
              {
                description:
                  'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\n\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to PCA products, they are segmented in relation to different markets that they wish to focus on. ',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'OBPCAData1', additionalProperties: false },
)

export type OBPCAData1 = Static<typeof OBPCAData1Schema>

export const PhoneNumber1Schema = Type.String({
  ref: 'PhoneNumber_1',
  pattern: '\\+[0-9]{1,3}-[0-9()+\\-]{1,30}',
  description:
    'Collection of information that identifies a mobile phone number, as defined by telecom services.',
})

export type PhoneNumber1 = Static<typeof PhoneNumber1Schema>

export const PartyIdSchema = Type.String({
  ref: 'PartyId',
  minLength: 1,
  maxLength: 40,
  description:
    'A unique and immutable identifier used to identify the customer resource. This identifier has no meaning to the account owner.',
})

export type PartyId = Static<typeof PartyIdSchema>

export const PartyNumberSchema = Type.String({
  ref: 'PartyNumber',
  minLength: 1,
  maxLength: 35,
  description: 'Number assigned by an agent to identify its customer.',
})

export type PartyNumber = Static<typeof PartyNumberSchema>

export const PhoneNumber0Schema = Type.String({
  ref: 'PhoneNumber_0',
  pattern: '\\+[0-9]{1,3}-[0-9()+\\-]{1,30}',
  description:
    'Collection of information that identifies a phone number, as defined by telecom services.',
})

export type PhoneNumber0 = Static<typeof PhoneNumber0Schema>

export const OBPartyRelationships1Schema = Type.Object(
  {
    Account: Type.Optional(
      Type.Object(
        {
          Id: Type.String({
            minLength: 1,
            maxLength: 40,
            description:
              'Unique identification as assigned by the ASPSP to uniquely identify the related resource.',
          }),
          Related: Type.String({
            format: 'uri',
            description: 'Absolute URI to the related resource.',
          }),
        },
        { description: 'Relationship to the Account resource.' },
      ),
    ),
  },
  { ref: 'OBPartyRelationships1', description: "The Party's relationships with other resources." },
)

export type OBPartyRelationships1 = Static<typeof OBPartyRelationships1Schema>

export const OBParty2Schema = Type.Object(
  {
    AccountRole: Type.Optional(OBExternalAccountRole1CodeSchema),
    Address: Type.Optional(
      Type.Array(
        Type.Object(
          {
            AddressLine: Type.Optional(
              Type.Array(
                Type.String({
                  minLength: 1,
                  maxLength: 70,
                  description:
                    'Information that locates and identifies a specific address, as defined by postal services, that is presented in free format text.',
                }),
                { minItems: 0, maxItems: 5 },
              ),
            ),
            AddressType: Type.Optional(OBAddressTypeCodeSchema),
            BuildingNumber: Type.Optional(BuildingNumberSchema),
            Country: CountryCodeSchema,
            CountrySubDivision: Type.Optional(CountrySubDivisionSchema),
            PostCode: Type.Optional(PostCodeSchema),
            StreetName: Type.Optional(StreetNameSchema),
            TownName: Type.Optional(TownNameSchema),
          },
          { description: 'Postal address of a party.' },
        ),
      ),
    ),
    BeneficialOwnership: Type.Optional(Type.Boolean()),
    EmailAddress: Type.Optional(EmailAddressSchema),
    FullLegalName: Type.Optional(FullLegalNameSchema),
    LegalStructure: Type.Optional(OBExternalLegalStructureType1CodeSchema),
    Mobile: Type.Optional(PhoneNumber1Schema),
    Name: Type.Optional(Name3Schema),
    PartyId: PartyIdSchema,
    PartyNumber: Type.Optional(PartyNumberSchema),
    PartyType: Type.Optional(OBExternalPartyType1CodeSchema),
    Phone: Type.Optional(PhoneNumber0Schema),
    Relationships: Type.Optional(OBPartyRelationships1Schema),
  },
  { ref: 'OBParty2', additionalProperties: false },
)

export type OBParty2 = Static<typeof OBParty2Schema>

export const OBRate10Schema = Type.Number({
  ref: 'OBRate1_0',
  description:
    'Rate charged for Statement Fee (where it is charged in terms of a rate rather than an amount)',
})

export type OBRate10 = Static<typeof OBRate10Schema>

export const OBRate11Schema = Type.Number({
  ref: 'OBRate1_1',
  description:
    'field representing a percentage (e.g. 0.05 represents 5% and 0.9525 represents 95.25%). Note the number of decimal places may vary.',
})

export type OBRate11 = Static<typeof OBRate11Schema>

export const OBReadAccount6Schema = Type.Object(
  {
    Data: Type.Object({ Account: Type.Optional(Type.Array(OBAccount6Schema)) }),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBReadAccount6', additionalProperties: false },
)

export type OBReadAccount6 = Static<typeof OBReadAccount6Schema>

export const OBReadBalance1Schema = Type.Object(
  {
    Data: Type.Object({
      Balance: Type.Array(
        Type.Object(
          {
            AccountId: AccountIdSchema,
            Amount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCode1Schema,
              },
              { description: 'Amount of money of the cash balance.' },
            ),
            CreditDebitIndicator: OBCreditDebitCode2Schema,
            CreditLine: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    Amount: Type.Optional(
                      Type.Object(
                        {
                          Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                          Currency: ActiveOrHistoricCurrencyCode1Schema,
                        },
                        { description: 'Amount of money of the credit line.' },
                      ),
                    ),
                    Included: Type.Boolean({
                      description:
                        'Indicates whether or not the credit line is included in the balance of the account.\nUsage: If not present, credit line is not included in the balance amount of the account.',
                    }),
                    Type: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('Available'),
                          Type.Literal('Credit'),
                          Type.Literal('Emergency'),
                          Type.Literal('Pre-Agreed'),
                          Type.Literal('Temporary'),
                        ],
                        { description: 'Limit type, in a coded form.' },
                      ),
                    ),
                  },
                  { description: 'Set of elements used to provide details on the credit line.' },
                ),
              ),
            ),
            DateTime: Type.String({
              format: 'date-time',
              description:
                'Indicates the date (and time) of the balance.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
            Type: OBBalanceType1CodeSchema,
          },
          { description: 'Set of elements used to define the balance details.' },
        ),
        { minItems: 1 },
      ),
    }),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBReadBalance1', additionalProperties: false },
)

export type OBReadBalance1 = Static<typeof OBReadBalance1Schema>

export const OBReadBeneficiary5Schema = Type.Object(
  {
    Data: Type.Object({ Beneficiary: Type.Optional(Type.Array(OBBeneficiary5Schema)) }),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBReadBeneficiary5', additionalProperties: false },
)

export type OBReadBeneficiary5 = Static<typeof OBReadBeneficiary5Schema>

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
  {
    Data: Type.Object({
      ExpirationDateTime: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'Specified date and time the permissions will expire.\nIf this is not populated, the permissions will be open ended.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ),
      Permissions: Type.Array(
        Type.Union(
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
            description:
              'Specifies the Open Banking account access data types. This is a list of the data clusters being consented by the PSU, and requested for authorisation with the ASPSP.',
          },
        ),
        { minItems: 1 },
      ),
      TransactionFromDateTime: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'Specified start date and time for the transaction query period.\nIf this is not populated, the start date will be open ended, and data will be returned from the earliest available transaction.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ),
      TransactionToDateTime: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'Specified end date and time for the transaction query period.\nIf this is not populated, the end date will be open ended, and data will be returned to the latest available transaction.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ),
    }),
    Risk: OBRisk2Schema,
  },
  { ref: 'OBReadConsent1', additionalProperties: false },
)

export type OBReadConsent1 = Static<typeof OBReadConsent1Schema>

export const OBReadConsentResponse1Schema = Type.Object(
  {
    Data: Type.Object({
      ConsentId: Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'Unique identification as assigned to identify the account access consent resource.',
      }),
      CreationDateTime: CreationDateTimeSchema,
      ExpirationDateTime: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'Specified date and time the permissions will expire.\nIf this is not populated, the permissions will be open ended.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ),
      Permissions: Type.Array(
        Type.Union(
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
            description:
              'Specifies the Open Banking account access data types. This is a list of the data clusters being consented by the PSU, and requested for authorisation with the ASPSP.',
          },
        ),
        { minItems: 1 },
      ),
      Status: Type.Union(
        [
          Type.Literal('Authorised'),
          Type.Literal('AwaitingAuthorisation'),
          Type.Literal('Rejected'),
          Type.Literal('Revoked'),
        ],
        { description: 'Specifies the status of consent resource in code form.' },
      ),
      StatusUpdateDateTime: StatusUpdateDateTimeSchema,
      TransactionFromDateTime: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'Specified start date and time for the transaction query period.\nIf this is not populated, the start date will be open ended, and data will be returned from the earliest available transaction.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ),
      TransactionToDateTime: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'Specified end date and time for the transaction query period.\nIf this is not populated, the end date will be open ended, and data will be returned to the latest available transaction.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ),
    }),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
    Risk: OBRisk2Schema,
  },
  { ref: 'OBReadConsentResponse1', additionalProperties: false },
)

export type OBReadConsentResponse1 = Static<typeof OBReadConsentResponse1Schema>

export const StartDateTimeSchema = Type.String({
  ref: 'StartDateTime',
  format: 'date-time',
  description:
    'Date and time at which the statement period starts.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type StartDateTime = Static<typeof StartDateTimeSchema>

export const StatementIdSchema = Type.String({
  ref: 'StatementId',
  minLength: 1,
  maxLength: 40,
  description:
    'Unique identifier for the statement resource within an servicing institution. This identifier is both unique and immutable.',
})

export type StatementId = Static<typeof StatementIdSchema>

export const RateSchema = Type.String({
  ref: 'Rate',
  pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
  description: 'Rate associated with the statement rate type.',
})

export type Rate = Static<typeof RateSchema>

export const StatementReferenceSchema = Type.String({
  ref: 'StatementReference',
  minLength: 1,
  maxLength: 35,
  description:
    'Unique reference for the statement. This reference may be optionally populated if available.',
})

export type StatementReference = Static<typeof StatementReferenceSchema>

export const ValueSchema = Type.String({
  ref: 'Value',
  minLength: 1,
  maxLength: 40,
  description: 'Value associated with the statement value type.',
})

export type Value = Static<typeof ValueSchema>

export const OBStatement2Schema = Type.Object(
  {
    AccountId: AccountIdSchema,
    CreationDateTime: CreationDateTimeSchema,
    EndDateTime: EndDateTimeSchema,
    StartDateTime: StartDateTimeSchema,
    StatementAmount: Type.Optional(
      Type.Array(
        Type.Object(
          {
            Amount: OBActiveOrHistoricCurrencyAndAmount8Schema,
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Type: OBExternalStatementAmountType1CodeSchema,
          },
          {
            description:
              'Set of elements used to provide details of a generic amount for the statement resource.',
          },
        ),
      ),
    ),
    StatementBenefit: Type.Optional(
      Type.Array(
        Type.Object(
          {
            Amount: OBActiveOrHistoricCurrencyAndAmount5Schema,
            Type: OBExternalStatementBenefitType1CodeSchema,
          },
          {
            description:
              'Set of elements used to provide details of a benefit or reward amount for the statement resource.',
          },
        ),
      ),
    ),
    StatementDateTime: Type.Optional(
      Type.Array(
        Type.Object(
          { DateTime: DateTimeSchema, Type: OBExternalStatementDateTimeType1CodeSchema },
          {
            description:
              'Set of elements used to provide details of a generic date time for the statement resource.',
          },
        ),
      ),
    ),
    StatementDescription: Type.Optional(
      Type.Array(
        Type.String({
          minLength: 1,
          maxLength: 500,
          description: 'Other descriptions that may be available for the statement resource.',
        }),
      ),
    ),
    StatementFee: Type.Optional(
      Type.Array(
        Type.Object(
          {
            Amount: OBActiveOrHistoricCurrencyAndAmount6Schema,
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Description: Type.Optional(Description1Schema),
            Frequency: Type.Optional(OBExternalStatementFeeFrequency1CodeSchema),
            Rate: Type.Optional(OBRate10Schema),
            RateType: Type.Optional(OBExternalStatementFeeRateType1CodeSchema),
            Type: OBExternalStatementFeeType1CodeSchema,
          },
          {
            description:
              'Set of elements used to provide details of a fee for the statement resource.',
          },
        ),
      ),
    ),
    StatementId: Type.Optional(StatementIdSchema),
    StatementInterest: Type.Optional(
      Type.Array(
        Type.Object(
          {
            Amount: OBActiveOrHistoricCurrencyAndAmount7Schema,
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Description: Type.Optional(Description2Schema),
            Frequency: Type.Optional(OBExternalStatementInterestFrequency1CodeSchema),
            Rate: Type.Optional(OBRate11Schema),
            RateType: Type.Optional(OBExternalStatementInterestRateType1CodeSchema),
            Type: OBExternalStatementInterestType1CodeSchema,
          },
          {
            description:
              'Set of elements used to provide details of a generic interest amount related to the statement resource.',
          },
        ),
      ),
    ),
    StatementRate: Type.Optional(
      Type.Array(
        Type.Object(
          { Rate: RateSchema, Type: OBExternalStatementRateType1CodeSchema },
          {
            description:
              'Set of elements used to provide details of a generic rate related to the statement resource.',
          },
        ),
      ),
    ),
    StatementReference: Type.Optional(StatementReferenceSchema),
    StatementValue: Type.Optional(
      Type.Array(
        Type.Object(
          { Type: OBExternalStatementValueType1CodeSchema, Value: ValueSchema },
          {
            description:
              'Set of elements used to provide details of a generic number value related to the statement resource.',
          },
        ),
      ),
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
  { Statement: Type.Optional(Type.Array(OBStatement2Schema)) },
  { ref: 'OBReadDataStatement2', additionalProperties: false },
)

export type OBReadDataStatement2 = Static<typeof OBReadDataStatement2Schema>

export const OBTransactionCashBalanceSchema = Type.Object(
  {
    Amount: Type.Object(
      {
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCode1Schema,
      },
      {
        description:
          'Amount of money of the cash balance after a transaction entry is applied to the account..',
      },
    ),
    CreditDebitIndicator: OBCreditDebitCode2Schema,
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

export const OBTransactionCardInstrument1Schema = Type.Object(
  {
    AuthorisationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ConsumerDevice'),
          Type.Literal('Contactless'),
          Type.Literal('None'),
          Type.Literal('PIN'),
        ],
        { description: 'The card authorisation type.' },
      ),
    ),
    CardSchemeName: Type.Union(
      [
        Type.Literal('AmericanExpress'),
        Type.Literal('Diners'),
        Type.Literal('Discover'),
        Type.Literal('MasterCard'),
        Type.Literal('VISA'),
      ],
      { description: 'Name of the card scheme.' },
    ),
    Identification: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 34,
        description:
          'Identification assigned by an institution to identify the card instrument used in the transaction. This identification is known by the account owner, and may be masked.',
      }),
    ),
    Name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 70,
        description: 'Name of the cardholder using the card instrument.',
      }),
    ),
  },
  {
    ref: 'OBTransactionCardInstrument1',
    additionalProperties: false,
    description: 'Set of elements to describe the card instrument used in the transaction.',
  },
)

export type OBTransactionCardInstrument1 = Static<typeof OBTransactionCardInstrument1Schema>

export const ProprietaryBankTransactionCodeStructure1Schema = Type.Object(
  {
    Code: Type.String({
      minLength: 1,
      maxLength: 35,
      description: 'Proprietary bank transaction code to identify the underlying transaction.',
    }),
    Issuer: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 35,
        description: 'Identification of the issuer of the proprietary bank transaction code.',
      }),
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

export const TransactionIdSchema = Type.String({
  ref: 'TransactionId',
  minLength: 1,
  maxLength: 210,
  description:
    'Unique identifier for the transaction within an servicing institution. This identifier is both unique and immutable.',
})

export type TransactionId = Static<typeof TransactionIdSchema>

export const TransactionInformationSchema = Type.String({
  ref: 'TransactionInformation',
  minLength: 1,
  maxLength: 500,
  description:
    'Further details of the transaction. \nThis is the transaction narrative, which is unstructured text.',
})

export type TransactionInformation = Static<typeof TransactionInformationSchema>

export const OBTransactionMutability1CodeSchema = Type.Union(
  [Type.Literal('Mutable'), Type.Literal('Immutable')],
  {
    ref: 'OBTransactionMutability1Code',
    description: 'Specifies the Mutability of the Transaction record.',
  },
)

export type OBTransactionMutability1Code = Static<typeof OBTransactionMutability1CodeSchema>

export const TransactionReferenceSchema = Type.String({
  ref: 'TransactionReference',
  minLength: 1,
  maxLength: 210,
  description:
    'Unique reference for the transaction. This reference is optionally populated, and may as an example be the FPID in the Faster Payments context.',
})

export type TransactionReference = Static<typeof TransactionReferenceSchema>

export const ValueDateTimeSchema = Type.String({
  ref: 'ValueDateTime',
  format: 'date-time',
  description:
    'Date and time at which assets become available to the account owner in case of a credit entry, or cease to be available to the account owner in case of a debit transaction entry.\nUsage: If transaction entry status is pending and value date is present, then the value date refers to an expected/requested value date.\nFor transaction entries subject to availability/float and for which availability information is provided, the value date must not be used. In this case the availability component identifies the number of availability days.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type ValueDateTime = Static<typeof ValueDateTimeSchema>

export const OBTransaction6Schema = Type.Object(
  {
    AccountId: AccountIdSchema,
    AddressLine: Type.Optional(AddressLineSchema),
    Amount: OBActiveOrHistoricCurrencyAndAmount9Schema,
    Balance: Type.Optional(OBTransactionCashBalanceSchema),
    BankTransactionCode: Type.Optional(OBBankTransactionCodeStructure1Schema),
    BookingDateTime: BookingDateTimeSchema,
    CardInstrument: Type.Optional(OBTransactionCardInstrument1Schema),
    ChargeAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmount10Schema),
    CreditDebitIndicator: OBCreditDebitCode1Schema,
    CreditorAccount: Type.Optional(OBCashAccount60Schema),
    CreditorAgent: Type.Optional(OBBranchAndFinancialInstitutionIdentification61Schema),
    CurrencyExchange: Type.Optional(OBCurrencyExchange5Schema),
    DebtorAccount: Type.Optional(OBCashAccount61Schema),
    DebtorAgent: Type.Optional(OBBranchAndFinancialInstitutionIdentification62Schema),
    MerchantDetails: Type.Optional(OBMerchantDetails1Schema),
    ProprietaryBankTransactionCode: Type.Optional(ProprietaryBankTransactionCodeStructure1Schema),
    StatementReference: Type.Optional(Type.Array(StatementReferenceSchema)),
    Status: OBEntryStatus1CodeSchema,
    SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
    TransactionId: Type.Optional(TransactionIdSchema),
    TransactionInformation: Type.Optional(TransactionInformationSchema),
    TransactionMutability: Type.Optional(OBTransactionMutability1CodeSchema),
    TransactionReference: Type.Optional(TransactionReferenceSchema),
    ValueDateTime: Type.Optional(ValueDateTimeSchema),
  },
  {
    ref: 'OBTransaction6',
    additionalProperties: false,
    description: 'Provides further details on an entry in the report.',
  },
)

export type OBTransaction6 = Static<typeof OBTransaction6Schema>

export const OBReadDataTransaction6Schema = Type.Object(
  { Transaction: Type.Optional(Type.Array(OBTransaction6Schema)) },
  { ref: 'OBReadDataTransaction6', additionalProperties: false },
)

export type OBReadDataTransaction6 = Static<typeof OBReadDataTransaction6Schema>

export const PreviousPaymentDateTimeSchema = Type.String({
  ref: 'PreviousPaymentDateTime',
  format: 'date-time',
  description:
    'Date of most recent direct debit collection.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type PreviousPaymentDateTime = Static<typeof PreviousPaymentDateTimeSchema>

export const OBReadDirectDebit2Schema = Type.Object(
  {
    Data: Type.Object({
      DirectDebit: Type.Optional(
        Type.Array(
          Type.Object(
            {
              AccountId: AccountIdSchema,
              DirectDebitId: Type.Optional(DirectDebitIdSchema),
              DirectDebitStatusCode: Type.Optional(OBExternalDirectDebitStatus1CodeSchema),
              Frequency: Type.Optional(
                Type.String({
                  description:
                    'Regularity with which direct debit instructions are to be created and processed.',
                }),
              ),
              MandateIdentification: MandateIdentificationSchema,
              Name: Name2Schema,
              PreviousPaymentAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmount0Schema),
              PreviousPaymentDateTime: Type.Optional(PreviousPaymentDateTimeSchema),
            },
            { description: 'Account to or from which a cash entry is made.' },
          ),
        ),
      ),
    }),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBReadDirectDebit2', additionalProperties: false },
)

export type OBReadDirectDebit2 = Static<typeof OBReadDirectDebit2Schema>

export const OBReadOffer1Schema = Type.Object(
  {
    Data: Type.Object({
      Offer: Type.Optional(
        Type.Array(
          Type.Object({
            AccountId: AccountIdSchema,
            Amount: Type.Optional(
              Type.Object(
                {
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCode1Schema,
                },
                { description: 'Amount of money associated with the offer type.' },
              ),
            ),
            Description: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 500,
                description: 'Further details of the offer.',
              }),
            ),
            EndDateTime: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'Date and time at which the offer ends.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            Fee: Type.Optional(
              Type.Object(
                {
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCode1Schema,
                },
                { description: 'Fee associated with the offer type.' },
              ),
            ),
            OfferId: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 40,
                description:
                  'A unique and immutable identifier used to identify the offer resource. This identifier has no meaning to the account owner.',
              }),
            ),
            OfferType: Type.Optional(
              Type.Union(
                [
                  Type.Literal('BalanceTransfer'),
                  Type.Literal('LimitIncrease'),
                  Type.Literal('MoneyTransfer'),
                  Type.Literal('Other'),
                  Type.Literal('PromotionalRate'),
                ],
                { description: 'Offer type, in a coded form.' },
              ),
            ),
            Rate: Type.Optional(
              Type.String({
                pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                description: 'Rate associated with the offer type.',
              }),
            ),
            StartDateTime: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'Date and time at which the offer starts.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            Term: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 500,
                description: 'Further details of the term of the offer.',
              }),
            ),
            URL: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 256,
                description:
                  'URL (Uniform Resource Locator) where documentation on the offer can be found',
              }),
            ),
            Value: Type.Optional(
              Type.Integer({ description: 'Value associated with the offer type.' }),
            ),
          }),
        ),
      ),
    }),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBReadOffer1', additionalProperties: false },
)

export type OBReadOffer1 = Static<typeof OBReadOffer1Schema>

export const OBReadParty2Schema = Type.Object(
  {
    Data: Type.Object({ Party: Type.Optional(OBParty2Schema) }),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBReadParty2', additionalProperties: false },
)

export type OBReadParty2 = Static<typeof OBReadParty2Schema>

export const OBReadParty3Schema = Type.Object(
  {
    Data: Type.Object({ Party: Type.Optional(Type.Array(OBParty2Schema)) }),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBReadParty3', additionalProperties: false },
)

export type OBReadParty3 = Static<typeof OBReadParty3Schema>

export const OBInterestCalculationMethod1CodeSchema = Type.Union(
  [Type.Literal('ITCO'), Type.Literal('ITOT'), Type.Literal('ITSI')],
  { ref: 'OB_InterestCalculationMethod1Code', description: 'Methods of calculating interest' },
)

export type OBInterestCalculationMethod1Code = Static<typeof OBInterestCalculationMethod1CodeSchema>

export const OBCodeMnemonicSchema = Type.String({
  ref: 'OB_CodeMnemonic',
  pattern: '^\\\\w{0,4}$',
  description: 'The four letter Mnemonic used within an XML file to identify a code',
})

export type OBCodeMnemonic = Static<typeof OBCodeMnemonicSchema>

export const OBOtherCodeType10Schema = Type.Object(
  { Code: Type.Optional(OBCodeMnemonicSchema), Description: Description3Schema, Name: Name4Schema },
  { ref: 'OB_OtherCodeType1_0', additionalProperties: false },
)

export type OBOtherCodeType10 = Static<typeof OBOtherCodeType10Schema>

export const OBInterestFixedVariableType1CodeSchema = Type.Union(
  [Type.Literal('INFI'), Type.Literal('INVA')],
  {
    ref: 'OB_InterestFixedVariableType1Code',
    description: 'Type of interest rate, Fixed or Variable',
  },
)

export type OBInterestFixedVariableType1Code = Static<typeof OBInterestFixedVariableType1CodeSchema>

export const OBOtherCodeType11Schema = Type.Object(
  { Code: Type.Optional(OBCodeMnemonicSchema), Description: Description3Schema, Name: Name4Schema },
  {
    ref: 'OB_OtherCodeType1_1',
    additionalProperties: false,
    description: 'Other application frequencies that are not available in the standard code list',
  },
)

export type OBOtherCodeType11 = Static<typeof OBOtherCodeType11Schema>

export const OBOtherCodeType12Schema = Type.Object(
  { Code: Type.Optional(OBCodeMnemonicSchema), Description: Description3Schema, Name: Name4Schema },
  {
    ref: 'OB_OtherCodeType1_2',
    additionalProperties: false,
    description: 'Other calculation frequency which is not available in the standard code set.',
  },
)

export type OBOtherCodeType12 = Static<typeof OBOtherCodeType12Schema>

export const OBFeeFrequency1Code4Schema = Type.Union(
  [
    Type.Literal('FEAC'),
    Type.Literal('FEAO'),
    Type.Literal('FECP'),
    Type.Literal('FEDA'),
    Type.Literal('FEHO'),
    Type.Literal('FEI'),
    Type.Literal('FEMO'),
    Type.Literal('FEOA'),
    Type.Literal('FEOT'),
    Type.Literal('FEPC'),
    Type.Literal('FEPH'),
    Type.Literal('FEPO'),
    Type.Literal('FEPS'),
    Type.Literal('FEPT'),
    Type.Literal('FEPTA'),
    Type.Literal('FEPTP'),
    Type.Literal('FEQU'),
    Type.Literal('FESM'),
    Type.Literal('FEST'),
    Type.Literal('FEWE'),
    Type.Literal('FEYE'),
  ],
  {
    ref: 'OB_FeeFrequency1Code_4',
    description: 'Period e.g. day, week, month etc. for which the fee/charge is capped',
  },
)

export type OBFeeFrequency1Code4 = Static<typeof OBFeeFrequency1Code4Schema>

export const OBAmount14Schema = Type.String({
  ref: 'OB_Amount1_4',
  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
  description:
    'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
})

export type OBAmount14 = Static<typeof OBAmount14Schema>

export const OBMinMaxType1CodeSchema = Type.Union([Type.Literal('FMMN'), Type.Literal('FMMX')], {
  ref: 'OB_MinMaxType1Code',
  description: 'Min Max type',
})

export type OBMinMaxType1Code = Static<typeof OBMinMaxType1CodeSchema>

export const OBFeeFrequency1Code2Schema = Type.Union(
  [
    Type.Literal('FEAC'),
    Type.Literal('FEAO'),
    Type.Literal('FECP'),
    Type.Literal('FEDA'),
    Type.Literal('FEHO'),
    Type.Literal('FEI'),
    Type.Literal('FEMO'),
    Type.Literal('FEOA'),
    Type.Literal('FEOT'),
    Type.Literal('FEPC'),
    Type.Literal('FEPH'),
    Type.Literal('FEPO'),
    Type.Literal('FEPS'),
    Type.Literal('FEPT'),
    Type.Literal('FEPTA'),
    Type.Literal('FEPTP'),
    Type.Literal('FEQU'),
    Type.Literal('FESM'),
    Type.Literal('FEST'),
    Type.Literal('FEWE'),
    Type.Literal('FEYE'),
  ],
  {
    ref: 'OB_FeeFrequency1Code_2',
    description: 'How frequently the fee/charge is applied to the account',
  },
)

export type OBFeeFrequency1Code2 = Static<typeof OBFeeFrequency1Code2Schema>

export const OBFeeFrequency1Code3Schema = Type.Union(
  [
    Type.Literal('FEAC'),
    Type.Literal('FEAO'),
    Type.Literal('FECP'),
    Type.Literal('FEDA'),
    Type.Literal('FEHO'),
    Type.Literal('FEI'),
    Type.Literal('FEMO'),
    Type.Literal('FEOA'),
    Type.Literal('FEOT'),
    Type.Literal('FEPC'),
    Type.Literal('FEPH'),
    Type.Literal('FEPO'),
    Type.Literal('FEPS'),
    Type.Literal('FEPT'),
    Type.Literal('FEPTA'),
    Type.Literal('FEPTP'),
    Type.Literal('FEQU'),
    Type.Literal('FESM'),
    Type.Literal('FEST'),
    Type.Literal('FEWE'),
    Type.Literal('FEYE'),
  ],
  { ref: 'OB_FeeFrequency1Code_3', description: 'How frequently the fee/charge is calculated' },
)

export type OBFeeFrequency1Code3 = Static<typeof OBFeeFrequency1Code3Schema>

export const OBAmount13Schema = Type.String({
  ref: 'OB_Amount1_3',
  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
  description:
    'Fee Amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
})

export type OBAmount13 = Static<typeof OBAmount13Schema>

export const OBRate112Schema = Type.String({
  ref: 'OB_Rate1_1',
  pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
  description:
    'Rate charged for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
})

export type OBRate112 = Static<typeof OBRate112Schema>

export const OBInterestRateType1Code1Schema = Type.Union(
  [
    Type.Literal('INBB'),
    Type.Literal('INFR'),
    Type.Literal('INGR'),
    Type.Literal('INLR'),
    Type.Literal('INNE'),
    Type.Literal('INOT'),
  ],
  {
    ref: 'OB_InterestRateType1Code_1',
    description:
      'Rate type for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
  },
)

export type OBInterestRateType1Code1 = Static<typeof OBInterestRateType1Code1Schema>

export const OBFeeType1CodeSchema = Type.Union(
  [
    Type.Literal('FEPF'),
    Type.Literal('FTOT'),
    Type.Literal('FYAF'),
    Type.Literal('FYAM'),
    Type.Literal('FYAQ'),
    Type.Literal('FYCP'),
    Type.Literal('FYDB'),
    Type.Literal('FYMI'),
    Type.Literal('FYXX'),
  ],
  { ref: 'OB_FeeType1Code', description: 'Fee/Charge Type' },
)

export type OBFeeType1Code = Static<typeof OBFeeType1CodeSchema>

export const OBOtherCodeType16Schema = Type.Object(
  { Code: Type.Optional(OBCodeMnemonicSchema), Description: Description3Schema, Name: Name4Schema },
  {
    ref: 'OB_OtherCodeType1_6',
    additionalProperties: false,
    description: 'Other application frequencies not covered in the standard code list',
  },
)

export type OBOtherCodeType16 = Static<typeof OBOtherCodeType16Schema>

export const OBOtherCodeType17Schema = Type.Object(
  { Code: Type.Optional(OBCodeMnemonicSchema), Description: Description3Schema, Name: Name4Schema },
  {
    ref: 'OB_OtherCodeType1_7',
    additionalProperties: false,
    description: 'Other calculation frequency which is not available in standard code set.',
  },
)

export type OBOtherCodeType17 = Static<typeof OBOtherCodeType17Schema>

export const OBOtherCodeType15Schema = Type.Object(
  { Code: Type.Optional(OBCodeMnemonicSchema), Description: Description3Schema, Name: Name4Schema },
  {
    ref: 'OB_OtherCodeType1_5',
    additionalProperties: false,
    description: 'Other fee rate type which is not in the standard rate type list',
  },
)

export type OBOtherCodeType15 = Static<typeof OBOtherCodeType15Schema>

export const OBFeeCategory1CodeSchema = Type.Union(
  [Type.Literal('FCOT'), Type.Literal('FCRE'), Type.Literal('FCSV')],
  {
    ref: 'OB_FeeCategory1Code',
    description: 'Categorisation of fees and charges into standard categories.',
  },
)

export type OBFeeCategory1Code = Static<typeof OBFeeCategory1CodeSchema>

export const OBOtherFeeChargeDetailTypeSchema = Type.Object(
  {
    Code: Type.Optional(OBCodeMnemonicSchema),
    Description: Description3Schema,
    FeeCategory: OBFeeCategory1CodeSchema,
    Name: Name4Schema,
  },
  {
    ref: 'OB_OtherFeeChargeDetailType',
    additionalProperties: false,
    description: 'Other Fee/charge type which is not available in the standard code set',
  },
)

export type OBOtherFeeChargeDetailType = Static<typeof OBOtherFeeChargeDetailTypeSchema>

export const OBPeriod1CodeSchema = Type.Union(
  [
    Type.Literal('PACT'),
    Type.Literal('PDAY'),
    Type.Literal('PHYR'),
    Type.Literal('PMTH'),
    Type.Literal('PQTR'),
    Type.Literal('PWEK'),
    Type.Literal('PYER'),
  ],
  {
    ref: 'OB_Period1Code',
    description: 'Period e.g. day, week, month etc. for which the fee/charge is capped',
  },
)

export type OBPeriod1Code = Static<typeof OBPeriod1CodeSchema>

export const OBOtherCodeType18Schema = Type.Object(
  { Code: Type.Optional(OBCodeMnemonicSchema), Description: Description3Schema, Name: Name4Schema },
  {
    ref: 'OB_OtherCodeType1_8',
    additionalProperties: false,
    description: 'Other fee rate type which is not available in the standard code set',
  },
)

export type OBOtherCodeType18 = Static<typeof OBOtherCodeType18Schema>

export const OBAmount10Schema = Type.String({
  ref: 'OB_Amount1_0',
  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
  description: 'Cap amount charged for a fee/charge',
})

export type OBAmount10 = Static<typeof OBAmount10Schema>

export const OBFeeFrequency1Code0Schema = Type.Union(
  [
    Type.Literal('FEAC'),
    Type.Literal('FEAO'),
    Type.Literal('FECP'),
    Type.Literal('FEDA'),
    Type.Literal('FEHO'),
    Type.Literal('FEI'),
    Type.Literal('FEMO'),
    Type.Literal('FEOA'),
    Type.Literal('FEOT'),
    Type.Literal('FEPC'),
    Type.Literal('FEPH'),
    Type.Literal('FEPO'),
    Type.Literal('FEPS'),
    Type.Literal('FEPT'),
    Type.Literal('FEPTA'),
    Type.Literal('FEPTP'),
    Type.Literal('FEQU'),
    Type.Literal('FESM'),
    Type.Literal('FEST'),
    Type.Literal('FEWE'),
    Type.Literal('FEYE'),
  ],
  {
    ref: 'OB_FeeFrequency1Code_0',
    description: 'Frequency at which the overdraft charge is applied to the account',
  },
)

export type OBFeeFrequency1Code0 = Static<typeof OBFeeFrequency1Code0Schema>

export const OBFeeFrequency1Code1Schema = Type.Union(
  [
    Type.Literal('FEAC'),
    Type.Literal('FEAO'),
    Type.Literal('FECP'),
    Type.Literal('FEDA'),
    Type.Literal('FEHO'),
    Type.Literal('FEI'),
    Type.Literal('FEMO'),
    Type.Literal('FEOA'),
    Type.Literal('FEOT'),
    Type.Literal('FEPC'),
    Type.Literal('FEPH'),
    Type.Literal('FEPO'),
    Type.Literal('FEPS'),
    Type.Literal('FEPT'),
    Type.Literal('FEPTA'),
    Type.Literal('FEPTP'),
    Type.Literal('FEQU'),
    Type.Literal('FESM'),
    Type.Literal('FEST'),
    Type.Literal('FEWE'),
    Type.Literal('FEYE'),
  ],
  {
    ref: 'OB_FeeFrequency1Code_1',
    description: 'How often is the overdraft fee/charge calculated for the account.',
  },
)

export type OBFeeFrequency1Code1 = Static<typeof OBFeeFrequency1Code1Schema>

export const OBAmount12Schema = Type.String({
  ref: 'OB_Amount1_2',
  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
  description:
    'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
})

export type OBAmount12 = Static<typeof OBAmount12Schema>

export const OBRate102Schema = Type.String({
  ref: 'OB_Rate1_0',
  pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
  description:
    'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
})

export type OBRate102 = Static<typeof OBRate102Schema>

export const OBInterestRateType1Code0Schema = Type.Union(
  [
    Type.Literal('INBB'),
    Type.Literal('INFR'),
    Type.Literal('INGR'),
    Type.Literal('INLR'),
    Type.Literal('INNE'),
    Type.Literal('INOT'),
  ],
  {
    ref: 'OB_InterestRateType1Code_0',
    description:
      'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
  },
)

export type OBInterestRateType1Code0 = Static<typeof OBInterestRateType1Code0Schema>

export const OBOverdraftFeeType1CodeSchema = Type.Union(
  [
    Type.Literal('FBAO'),
    Type.Literal('FBAR'),
    Type.Literal('FBEB'),
    Type.Literal('FBIT'),
    Type.Literal('FBOR'),
    Type.Literal('FBOS'),
    Type.Literal('FBSC'),
    Type.Literal('FBTO'),
    Type.Literal('FBUB'),
    Type.Literal('FBUT'),
    Type.Literal('FTOT'),
    Type.Literal('FTUT'),
  ],
  { ref: 'OB_OverdraftFeeType1Code', description: 'Overdraft fee type' },
)

export type OBOverdraftFeeType1Code = Static<typeof OBOverdraftFeeType1CodeSchema>

export const OBAmount11Schema = Type.String({
  ref: 'OB_Amount1_1',
  pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
  description:
    'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
})

export type OBAmount11 = Static<typeof OBAmount11Schema>

export const OBOtherCodeType14Schema = Type.Object(
  { Code: Type.Optional(OBCodeMnemonicSchema), Description: Description3Schema, Name: Name4Schema },
  {
    ref: 'OB_OtherCodeType1_4',
    additionalProperties: false,
    description: 'Other fee rate type code which is not available in the standard code set',
  },
)

export type OBOtherCodeType14 = Static<typeof OBOtherCodeType14Schema>

export const OBOtherCodeType13Schema = Type.Object(
  { Code: Type.Optional(OBCodeMnemonicSchema), Description: Description3Schema, Name: Name4Schema },
  {
    ref: 'OB_OtherCodeType1_3',
    additionalProperties: false,
    description: 'Other Fee type which is not available in the standard code set',
  },
)

export type OBOtherCodeType13 = Static<typeof OBOtherCodeType13Schema>

export const OBReadProduct2Schema = Type.Object(
  {
    Data: Type.Object(
      {
        Product: Type.Optional(
          Type.Array(
            Type.Object(
              {
                AccountId: AccountIdSchema,
                BCA: Type.Optional(OBBCAData1Schema),
                MarketingStateId: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 35,
                    description:
                      'Unique and unambiguous identification of a  Product Marketing State.',
                  }),
                ),
                OtherProductType: Type.Optional(
                  Type.Object(
                    {
                      CreditInterest: Type.Optional(
                        Type.Object(
                          {
                            TierBandSet: Type.Array(
                              Type.Object(
                                {
                                  CalculationMethod: Type.Optional(
                                    OBInterestCalculationMethod1CodeSchema,
                                  ),
                                  Destination: Type.Union(
                                    [
                                      Type.Literal('INOT'),
                                      Type.Literal('INPA'),
                                      Type.Literal('INSC'),
                                    ],
                                    {
                                      description:
                                        'Describes whether accrued interest is payable only to the BCA or to another bank account',
                                    },
                                  ),
                                  Notes: Type.Optional(
                                    Type.Array(
                                      Type.String({
                                        minLength: 1,
                                        maxLength: 2000,
                                        description:
                                          'Optional additional notes to supplement the Tier Band Set details',
                                      }),
                                    ),
                                  ),
                                  OtherCalculationMethod: Type.Optional(OBOtherCodeType10Schema),
                                  OtherDestination: Type.Optional(OBOtherCodeType10Schema),
                                  TierBand: Type.Array(
                                    Type.Object(
                                      {
                                        AER: Type.String({
                                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                          description:
                                            'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \nRead more: Annual Equivalent Rate (AER) http://www.investopedia.com/terms/a/aer.asp#ixzz4gfR7IO1A',
                                        }),
                                        ApplicationFrequency: Type.Union(
                                          [
                                            Type.Literal('FQAT'),
                                            Type.Literal('FQDY'),
                                            Type.Literal('FQHY'),
                                            Type.Literal('FQMY'),
                                            Type.Literal('FQOT'),
                                            Type.Literal('FQQY'),
                                            Type.Literal('FQSD'),
                                            Type.Literal('FQWY'),
                                            Type.Literal('FQYY'),
                                          ],
                                          {
                                            description:
                                              "How often is interest applied to the Product for this tier/band i.e. how often the financial institution pays accumulated interest to the customer's account.",
                                          },
                                        ),
                                        BankInterestRate: Type.Optional(
                                          Type.String({
                                            pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                            description: 'Bank Interest for the product',
                                          }),
                                        ),
                                        BankInterestRateType: Type.Optional(
                                          Type.Union(
                                            [
                                              Type.Literal('INBB'),
                                              Type.Literal('INFR'),
                                              Type.Literal('INGR'),
                                              Type.Literal('INLR'),
                                              Type.Literal('INNE'),
                                              Type.Literal('INOT'),
                                            ],
                                            {
                                              description:
                                                "Interest rate types, other than AER, which financial institutions may use to describe the annual interest rate payable to the account holder's account.",
                                            },
                                          ),
                                        ),
                                        CalculationFrequency: Type.Optional(
                                          Type.Union(
                                            [
                                              Type.Literal('FQAT'),
                                              Type.Literal('FQDY'),
                                              Type.Literal('FQHY'),
                                              Type.Literal('FQMY'),
                                              Type.Literal('FQOT'),
                                              Type.Literal('FQQY'),
                                              Type.Literal('FQSD'),
                                              Type.Literal('FQWY'),
                                              Type.Literal('FQYY'),
                                            ],
                                            {
                                              description:
                                                'How often is credit interest calculated for the account.',
                                            },
                                          ),
                                        ),
                                        DepositInterestAppliedCoverage: Type.Optional(
                                          Type.Union(
                                            [
                                              Type.Literal('INBA'),
                                              Type.Literal('INTI'),
                                              Type.Literal('INWH'),
                                            ],
                                            { description: 'Amount on which Interest applied.' },
                                          ),
                                        ),
                                        FixedVariableInterestRateType:
                                          OBInterestFixedVariableType1CodeSchema,
                                        Identification: Type.Optional(
                                          Type.String({
                                            minLength: 1,
                                            maxLength: 35,
                                            description:
                                              'Unique and unambiguous identification of a  Tier Band for the Product.',
                                          }),
                                        ),
                                        Notes: Type.Optional(
                                          Type.Array(
                                            Type.String({
                                              minLength: 1,
                                              maxLength: 2000,
                                              description:
                                                'Optional additional notes to supplement the Tier Band details',
                                            }),
                                          ),
                                        ),
                                        OtherApplicationFrequency:
                                          Type.Optional(OBOtherCodeType11Schema),
                                        OtherBankInterestType: Type.Optional(
                                          Type.Object(
                                            {
                                              Code: Type.Optional(OBCodeMnemonicSchema),
                                              Description: Description3Schema,
                                              Name: Name4Schema,
                                            },
                                            {
                                              description:
                                                'Other interest rate types which are not available in the standard code list',
                                            },
                                          ),
                                        ),
                                        OtherCalculationFrequency:
                                          Type.Optional(OBOtherCodeType12Schema),
                                        TierValueMaximum: Type.Optional(
                                          Type.String({
                                            pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                            description:
                                              'Maximum deposit value for which the credit interest tier applies.',
                                          }),
                                        ),
                                        TierValueMinimum: Type.String({
                                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                          description:
                                            'Minimum deposit value for which the credit interest tier applies.',
                                        }),
                                      },
                                      { description: 'Tier Band Details' },
                                    ),
                                    { minItems: 1 },
                                  ),
                                  TierBandMethod: Type.Union(
                                    [
                                      Type.Literal('INBA'),
                                      Type.Literal('INTI'),
                                      Type.Literal('INWH'),
                                    ],
                                    {
                                      description:
                                        "The methodology of how credit interest is paid/applied. It can be:-\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n3. Whole\nThe same interest rate is applied irrespective of the product holder's account balance",
                                    },
                                  ),
                                },
                                {
                                  description:
                                    'The group of tiers or bands for which credit interest can be applied.',
                                },
                              ),
                              { minItems: 1 },
                            ),
                          },
                          {
                            description:
                              'Details about the interest that may be payable to the Account holders',
                          },
                        ),
                      ),
                      Description: Type.String({
                        minLength: 1,
                        maxLength: 350,
                        description: 'Description of the Product associated with the account',
                      }),
                      LoanInterest: Type.Optional(
                        Type.Object(
                          {
                            LoanInterestTierBandSet: Type.Array(
                              Type.Object(
                                {
                                  CalculationMethod: OBInterestCalculationMethod1CodeSchema,
                                  Identification: Type.Optional(
                                    Type.String({
                                      minLength: 1,
                                      maxLength: 35,
                                      description:
                                        'Loan interest tierbandset identification. Used by  loan providers for internal use purpose.',
                                    }),
                                  ),
                                  LoanInterestFeesCharges: Type.Optional(
                                    Type.Array(
                                      Type.Object(
                                        {
                                          LoanInterestFeeChargeCap: Type.Optional(
                                            Type.Array(
                                              Type.Object(
                                                {
                                                  CappingPeriod: Type.Optional(
                                                    OBFeeFrequency1Code4Schema,
                                                  ),
                                                  FeeCapAmount: Type.Optional(OBAmount14Schema),
                                                  FeeCapOccurrence: Type.Optional(Number1Schema),
                                                  FeeType: Type.Array(
                                                    Type.Union(
                                                      [
                                                        Type.Literal('FEPF'),
                                                        Type.Literal('FTOT'),
                                                        Type.Literal('FYAF'),
                                                        Type.Literal('FYAM'),
                                                        Type.Literal('FYAQ'),
                                                        Type.Literal('FYCP'),
                                                        Type.Literal('FYDB'),
                                                        Type.Literal('FYMI'),
                                                        Type.Literal('FYXX'),
                                                      ],
                                                      {
                                                        description:
                                                          'Fee/charge type which is being capped',
                                                      },
                                                    ),
                                                    { minItems: 1 },
                                                  ),
                                                  MinMaxType: OBMinMaxType1CodeSchema,
                                                  Notes: Type.Optional(
                                                    Type.Array(
                                                      Type.String({
                                                        minLength: 1,
                                                        maxLength: 2000,
                                                        description:
                                                          'Free text for adding  extra details for fee charge cap',
                                                      }),
                                                    ),
                                                  ),
                                                  OtherFeeType: Type.Optional(
                                                    Type.Array(
                                                      Type.Object(
                                                        {
                                                          Code: Type.Optional(OBCodeMnemonicSchema),
                                                          Description: Description3Schema,
                                                          Name: Name4Schema,
                                                        },
                                                        {
                                                          description:
                                                            'Other fee type code which is not available in the standard code set',
                                                        },
                                                      ),
                                                    ),
                                                  ),
                                                },
                                                {
                                                  description:
                                                    'Details about any caps (minimum/maximum charges) that apply to a particular fee/charge',
                                                },
                                              ),
                                            ),
                                          ),
                                          LoanInterestFeeChargeDetail: Type.Array(
                                            Type.Object(
                                              {
                                                ApplicationFrequency: OBFeeFrequency1Code2Schema,
                                                CalculationFrequency: OBFeeFrequency1Code3Schema,
                                                FeeAmount: Type.Optional(OBAmount13Schema),
                                                FeeRate: Type.Optional(OBRate112Schema),
                                                FeeRateType: Type.Optional(
                                                  OBInterestRateType1Code1Schema,
                                                ),
                                                FeeType: OBFeeType1CodeSchema,
                                                NegotiableIndicator: Type.Optional(
                                                  Type.Boolean({
                                                    description:
                                                      'Fee/charge which is usually negotiable rather than a fixed amount',
                                                  }),
                                                ),
                                                Notes: Type.Optional(
                                                  Type.Array(
                                                    Type.String({
                                                      minLength: 1,
                                                      maxLength: 2000,
                                                      description:
                                                        'Optional additional notes to supplement the fee/charge details.',
                                                    }),
                                                  ),
                                                ),
                                                OtherApplicationFrequency:
                                                  Type.Optional(OBOtherCodeType16Schema),
                                                OtherCalculationFrequency:
                                                  Type.Optional(OBOtherCodeType17Schema),
                                                OtherFeeRateType:
                                                  Type.Optional(OBOtherCodeType15Schema),
                                                OtherFeeType: Type.Optional(
                                                  OBOtherFeeChargeDetailTypeSchema,
                                                ),
                                              },
                                              { description: 'Other fees/charges details' },
                                            ),
                                            { minItems: 1 },
                                          ),
                                        },
                                        {
                                          description:
                                            'Contains details of fees and charges which are not associated with either LoanRepayment or features/benefits',
                                        },
                                      ),
                                    ),
                                  ),
                                  LoanInterestTierBand: Type.Array(
                                    Type.Object(
                                      {
                                        FixedVariableInterestRateType:
                                          OBInterestFixedVariableType1CodeSchema,
                                        Identification: Type.Optional(
                                          Type.String({
                                            minLength: 1,
                                            maxLength: 35,
                                            description:
                                              'Unique and unambiguous identification of a  Tier Band for a SME Loan.',
                                          }),
                                        ),
                                        LoanInterestFeesCharges: Type.Optional(
                                          Type.Array(
                                            Type.Object(
                                              {
                                                LoanInterestFeeChargeCap: Type.Optional(
                                                  Type.Array(
                                                    Type.Object(
                                                      {
                                                        CappingPeriod: Type.Optional(
                                                          OBFeeFrequency1Code4Schema,
                                                        ),
                                                        FeeCapAmount:
                                                          Type.Optional(OBAmount14Schema),
                                                        FeeCapOccurrence:
                                                          Type.Optional(Number1Schema),
                                                        FeeType: Type.Array(
                                                          Type.Union(
                                                            [
                                                              Type.Literal('FEPF'),
                                                              Type.Literal('FTOT'),
                                                              Type.Literal('FYAF'),
                                                              Type.Literal('FYAM'),
                                                              Type.Literal('FYAQ'),
                                                              Type.Literal('FYCP'),
                                                              Type.Literal('FYDB'),
                                                              Type.Literal('FYMI'),
                                                              Type.Literal('FYXX'),
                                                            ],
                                                            {
                                                              description:
                                                                'Fee/charge type which is being capped',
                                                            },
                                                          ),
                                                          { minItems: 1 },
                                                        ),
                                                        MinMaxType: OBMinMaxType1CodeSchema,
                                                        Notes: Type.Optional(
                                                          Type.Array(
                                                            Type.String({
                                                              minLength: 1,
                                                              maxLength: 2000,
                                                              description:
                                                                'Free text for adding  extra details for fee charge cap',
                                                            }),
                                                          ),
                                                        ),
                                                        OtherFeeType: Type.Optional(
                                                          Type.Array(
                                                            Type.Object(
                                                              {
                                                                Code: Type.Optional(
                                                                  OBCodeMnemonicSchema,
                                                                ),
                                                                Description: Description3Schema,
                                                                Name: Name4Schema,
                                                              },
                                                              {
                                                                description:
                                                                  'Other fee type code which is not available in the standard code set',
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                      },
                                                      {
                                                        description:
                                                          'Details about any caps (minimum/maximum charges) that apply to a particular fee/charge',
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                LoanInterestFeeChargeDetail: Type.Array(
                                                  Type.Object(
                                                    {
                                                      ApplicationFrequency:
                                                        OBFeeFrequency1Code2Schema,
                                                      CalculationFrequency:
                                                        OBFeeFrequency1Code3Schema,
                                                      FeeAmount: Type.Optional(OBAmount13Schema),
                                                      FeeRate: Type.Optional(OBRate112Schema),
                                                      FeeRateType: Type.Optional(
                                                        OBInterestRateType1Code1Schema,
                                                      ),
                                                      FeeType: OBFeeType1CodeSchema,
                                                      NegotiableIndicator: Type.Optional(
                                                        Type.Boolean({
                                                          description:
                                                            'Fee/charge which is usually negotiable rather than a fixed amount',
                                                        }),
                                                      ),
                                                      Notes: Type.Optional(
                                                        Type.Array(
                                                          Type.String({
                                                            minLength: 1,
                                                            maxLength: 2000,
                                                            description:
                                                              'Optional additional notes to supplement the fee/charge details.',
                                                          }),
                                                        ),
                                                      ),
                                                      OtherApplicationFrequency:
                                                        Type.Optional(OBOtherCodeType16Schema),
                                                      OtherCalculationFrequency:
                                                        Type.Optional(OBOtherCodeType17Schema),
                                                      OtherFeeRateType:
                                                        Type.Optional(OBOtherCodeType15Schema),
                                                      OtherFeeType: Type.Optional(
                                                        OBOtherFeeChargeDetailTypeSchema,
                                                      ),
                                                    },
                                                    { description: 'Other fees/charges details' },
                                                  ),
                                                  { minItems: 1 },
                                                ),
                                              },
                                              {
                                                description:
                                                  'Contains details of fees and charges which are not associated with either LoanRepayment or features/benefits',
                                              },
                                            ),
                                          ),
                                        ),
                                        LoanProviderInterestRate: Type.Optional(
                                          Type.String({
                                            pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                            description:
                                              'Loan provider Interest for the SME Loan product',
                                          }),
                                        ),
                                        LoanProviderInterestRateType: Type.Optional(
                                          Type.Union(
                                            [
                                              Type.Literal('INBB'),
                                              Type.Literal('INFR'),
                                              Type.Literal('INGR'),
                                              Type.Literal('INLR'),
                                              Type.Literal('INNE'),
                                              Type.Literal('INOT'),
                                            ],
                                            {
                                              description:
                                                'Interest rate types, other than APR, which financial institutions may use to describe the annual interest rate payable for the SME Loan.',
                                            },
                                          ),
                                        ),
                                        MaxTermPeriod: Type.Optional(
                                          Type.Union(
                                            [
                                              Type.Literal('PACT'),
                                              Type.Literal('PDAY'),
                                              Type.Literal('PHYR'),
                                              Type.Literal('PMTH'),
                                              Type.Literal('PQTR'),
                                              Type.Literal('PWEK'),
                                              Type.Literal('PYER'),
                                            ],
                                            {
                                              description:
                                                'The unit of period (days, weeks, months etc.) of the Maximum Term',
                                            },
                                          ),
                                        ),
                                        MinTermPeriod: Type.Union(
                                          [
                                            Type.Literal('PACT'),
                                            Type.Literal('PDAY'),
                                            Type.Literal('PHYR'),
                                            Type.Literal('PMTH'),
                                            Type.Literal('PQTR'),
                                            Type.Literal('PWEK'),
                                            Type.Literal('PYER'),
                                          ],
                                          {
                                            description:
                                              'The unit of period (days, weeks, months etc.) of the Minimum Term',
                                          },
                                        ),
                                        Notes: Type.Optional(
                                          Type.Array(
                                            Type.String({
                                              minLength: 1,
                                              maxLength: 2000,
                                              description:
                                                'Optional additional notes to supplement the Tier Band details',
                                            }),
                                          ),
                                        ),
                                        OtherLoanProviderInterestRateType: Type.Optional(
                                          Type.Object(
                                            {
                                              Code: Type.Optional(OBCodeMnemonicSchema),
                                              Description: Description3Schema,
                                              Name: Name4Schema,
                                            },
                                            {
                                              description:
                                                'Other loan interest rate types which are not available in the standard code list',
                                            },
                                          ),
                                        ),
                                        RepAPR: Type.String({
                                          pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                          description:
                                            'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \nFor SME Loan, this APR is the representative APR which includes any account fees.',
                                        }),
                                        TierValueMaxTerm: Type.Optional(
                                          Type.Integer({
                                            description:
                                              'Maximum loan term for which the loan interest tier applies.',
                                          }),
                                        ),
                                        TierValueMaximum: Type.Optional(
                                          Type.String({
                                            pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                            description:
                                              'Maximum loan value for which the loan interest tier applies.',
                                          }),
                                        ),
                                        TierValueMinTerm: Type.Integer({
                                          description:
                                            'Minimum loan term for which the loan interest tier applies.',
                                        }),
                                        TierValueMinimum: Type.String({
                                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                          description:
                                            'Minimum loan value for which the loan interest tier applies.',
                                        }),
                                      },
                                      { description: 'Tier Band Details' },
                                    ),
                                    { minItems: 1 },
                                  ),
                                  Notes: Type.Optional(
                                    Type.Array(
                                      Type.String({
                                        minLength: 1,
                                        maxLength: 2000,
                                        description:
                                          'Optional additional notes to supplement the Tier Band Set details',
                                      }),
                                    ),
                                  ),
                                  OtherCalculationMethod: Type.Optional(OBOtherCodeType10Schema),
                                  TierBandMethod: Type.Union(
                                    [
                                      Type.Literal('INBA'),
                                      Type.Literal('INTI'),
                                      Type.Literal('INWH'),
                                    ],
                                    {
                                      description:
                                        'The methodology of how credit interest is charged. It can be:-\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n3. Whole\nThe same interest rate is applied irrespective of the SME Loan balance',
                                    },
                                  ),
                                },
                                {
                                  description:
                                    'The group of tiers or bands for which debit interest can be applied.',
                                },
                              ),
                              { minItems: 1 },
                            ),
                            Notes: Type.Optional(
                              Type.Array(
                                Type.String({
                                  minLength: 1,
                                  maxLength: 2000,
                                  description:
                                    'Optional additional notes to supplement the LoanInterest',
                                }),
                              ),
                            ),
                          },
                          {
                            description:
                              'Details about the interest that may be payable to the SME Loan holders',
                          },
                        ),
                      ),
                      Name: Type.String({
                        minLength: 1,
                        maxLength: 350,
                        description: 'Long name associated with the product',
                      }),
                      OtherFeesCharges: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              FeeChargeCap: Type.Optional(
                                Type.Array(
                                  Type.Object(
                                    {
                                      CappingPeriod: Type.Optional(OBPeriod1CodeSchema),
                                      FeeCapAmount: Type.Optional(OBAmount14Schema),
                                      FeeCapOccurrence: Type.Optional(Number1Schema),
                                      FeeType: Type.Array(
                                        Type.Union(
                                          [
                                            Type.Literal('FEPF'),
                                            Type.Literal('FTOT'),
                                            Type.Literal('FYAF'),
                                            Type.Literal('FYAM'),
                                            Type.Literal('FYAQ'),
                                            Type.Literal('FYCP'),
                                            Type.Literal('FYDB'),
                                            Type.Literal('FYMI'),
                                            Type.Literal('FYXX'),
                                          ],
                                          { description: 'Fee/charge type which is being capped' },
                                        ),
                                        { minItems: 1 },
                                      ),
                                      MinMaxType: OBMinMaxType1CodeSchema,
                                      Notes: Type.Optional(
                                        Type.Array(
                                          Type.String({
                                            minLength: 1,
                                            maxLength: 2000,
                                            description:
                                              'Free text for adding  extra details for fee charge cap',
                                          }),
                                        ),
                                      ),
                                      OtherFeeType: Type.Optional(
                                        Type.Array(
                                          Type.Object(
                                            {
                                              Code: Type.Optional(OBCodeMnemonicSchema),
                                              Description: Description3Schema,
                                              Name: Name4Schema,
                                            },
                                            {
                                              description:
                                                'Other fee type code which is not available in the standard code set',
                                            },
                                          ),
                                        ),
                                      ),
                                    },
                                    {
                                      description:
                                        'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                                    },
                                  ),
                                ),
                              ),
                              FeeChargeDetail: Type.Array(
                                Type.Object(
                                  {
                                    ApplicationFrequency: OBFeeFrequency1Code2Schema,
                                    CalculationFrequency: Type.Optional(OBFeeFrequency1Code3Schema),
                                    FeeAmount: Type.Optional(OBAmount13Schema),
                                    FeeApplicableRange: Type.Optional(
                                      Type.Object(
                                        {
                                          MaximumAmount: Type.Optional(
                                            Type.String({
                                              pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                              description:
                                                'Maximum Amount on which fee is applicable (where it is expressed as an amount)',
                                            }),
                                          ),
                                          MaximumRate: Type.Optional(
                                            Type.String({
                                              pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                              description:
                                                'Maximum rate on which fee/charge is applicable(where it is expressed as an rate)',
                                            }),
                                          ),
                                          MinimumAmount: Type.Optional(
                                            Type.String({
                                              pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                              description:
                                                'Minimum Amount on which fee/charge is applicable (where it is expressed as an amount)',
                                            }),
                                          ),
                                          MinimumRate: Type.Optional(
                                            Type.String({
                                              pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                              description:
                                                'Minimum rate on which fee/charge is applicable(where it is expressed as an rate)',
                                            }),
                                          ),
                                        },
                                        {
                                          description:
                                            'Range or amounts or rates for which the fee/charge applies',
                                        },
                                      ),
                                    ),
                                    FeeCategory: OBFeeCategory1CodeSchema,
                                    FeeChargeCap: Type.Optional(
                                      Type.Array(
                                        Type.Object(
                                          {
                                            CappingPeriod: Type.Optional(OBPeriod1CodeSchema),
                                            FeeCapAmount: Type.Optional(OBAmount14Schema),
                                            FeeCapOccurrence: Type.Optional(Number1Schema),
                                            FeeType: Type.Array(
                                              Type.Union(
                                                [
                                                  Type.Literal('FEPF'),
                                                  Type.Literal('FTOT'),
                                                  Type.Literal('FYAF'),
                                                  Type.Literal('FYAM'),
                                                  Type.Literal('FYAQ'),
                                                  Type.Literal('FYCP'),
                                                  Type.Literal('FYDB'),
                                                  Type.Literal('FYMI'),
                                                  Type.Literal('FYXX'),
                                                ],
                                                {
                                                  description:
                                                    'Fee/charge type which is being capped',
                                                },
                                              ),
                                              { minItems: 1 },
                                            ),
                                            MinMaxType: OBMinMaxType1CodeSchema,
                                            Notes: Type.Optional(
                                              Type.Array(
                                                Type.String({
                                                  minLength: 1,
                                                  maxLength: 2000,
                                                  description:
                                                    'Free text for adding  extra details for fee charge cap',
                                                }),
                                              ),
                                            ),
                                            OtherFeeType: Type.Optional(
                                              Type.Array(
                                                Type.Object(
                                                  {
                                                    Code: Type.Optional(OBCodeMnemonicSchema),
                                                    Description: Description3Schema,
                                                    Name: Name4Schema,
                                                  },
                                                  {
                                                    description:
                                                      'Other fee type code which is not available in the standard code set',
                                                  },
                                                ),
                                              ),
                                            ),
                                          },
                                          {
                                            description:
                                              'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                                          },
                                        ),
                                      ),
                                    ),
                                    FeeRate: Type.Optional(OBRate112Schema),
                                    FeeRateType: Type.Optional(OBInterestRateType1Code1Schema),
                                    FeeType: OBFeeType1CodeSchema,
                                    NegotiableIndicator: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          'Fee/charge which is usually negotiable rather than a fixed amount',
                                      }),
                                    ),
                                    Notes: Type.Optional(
                                      Type.Array(
                                        Type.String({
                                          minLength: 1,
                                          maxLength: 2000,
                                          description:
                                            'Optional additional notes to supplement the fee/charge details.',
                                        }),
                                      ),
                                    ),
                                    OtherApplicationFrequency:
                                      Type.Optional(OBOtherCodeType16Schema),
                                    OtherCalculationFrequency:
                                      Type.Optional(OBOtherCodeType17Schema),
                                    OtherFeeCategoryType: Type.Optional(OBOtherCodeType10Schema),
                                    OtherFeeRateType: Type.Optional(OBOtherCodeType18Schema),
                                    OtherFeeType: Type.Optional(OBOtherFeeChargeDetailTypeSchema),
                                  },
                                  { description: 'Other fees/charges details' },
                                ),
                                { minItems: 1 },
                              ),
                              OtherTariffType: Type.Optional(
                                Type.Object(
                                  {
                                    Code: Type.Optional(OBCodeMnemonicSchema),
                                    Description: Description3Schema,
                                    Name: Name4Schema,
                                  },
                                  {
                                    description:
                                      'Other tariff type which is not in the standard list.',
                                  },
                                ),
                              ),
                              TariffName: Type.Optional(
                                Type.String({
                                  minLength: 1,
                                  maxLength: 350,
                                  description: 'Name of the tariff',
                                }),
                              ),
                              TariffType: Type.Optional(
                                Type.Union(
                                  [
                                    Type.Literal('TTEL'),
                                    Type.Literal('TTMX'),
                                    Type.Literal('TTOT'),
                                  ],
                                  { description: 'TariffType which defines the fee and charges.' },
                                ),
                              ),
                            },
                            {
                              description:
                                'Contains details of fees and charges which are not associated with either Overdraft or features/benefits',
                            },
                          ),
                        ),
                      ),
                      Overdraft: Type.Optional(
                        Type.Object(
                          {
                            Notes: Type.Optional(
                              Type.Array(
                                Type.String({
                                  minLength: 1,
                                  maxLength: 2000,
                                  description: 'Associated Notes about the overdraft rates',
                                }),
                              ),
                            ),
                            OverdraftTierBandSet: Type.Array(
                              Type.Object(
                                {
                                  AuthorisedIndicator: Type.Optional(
                                    Type.Boolean({
                                      description:
                                        'Indicates if the Overdraft is authorised (Y) or unauthorised (N)',
                                    }),
                                  ),
                                  BufferAmount: Type.Optional(
                                    Type.String({
                                      pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                      description:
                                        'When a customer exceeds their credit limit, a financial institution will not charge the customer unauthorised overdraft charges if they do not exceed by more than the buffer amount. Note: Authorised overdraft charges may still apply.',
                                    }),
                                  ),
                                  Identification: Type.Optional(
                                    Type.String({
                                      minLength: 1,
                                      maxLength: 35,
                                      description:
                                        'Unique and unambiguous identification of a  Tier Band for a overdraft product.',
                                    }),
                                  ),
                                  Notes: Type.Optional(
                                    Type.Array(
                                      Type.String({
                                        minLength: 1,
                                        maxLength: 2000,
                                        description:
                                          'Optional additional notes to supplement the overdraft Tier Band Set details',
                                      }),
                                    ),
                                  ),
                                  OverdraftFeesCharges: Type.Optional(
                                    Type.Array(
                                      Type.Object(
                                        {
                                          OverdraftFeeChargeCap: Type.Optional(
                                            Type.Array(
                                              Type.Object(
                                                {
                                                  CappingPeriod: Type.Optional(OBPeriod1CodeSchema),
                                                  FeeCapAmount: Type.Optional(OBAmount10Schema),
                                                  FeeCapOccurrence: Type.Optional(Number0Schema),
                                                  FeeType: Type.Array(
                                                    Type.Union(
                                                      [
                                                        Type.Literal('FBAO'),
                                                        Type.Literal('FBAR'),
                                                        Type.Literal('FBEB'),
                                                        Type.Literal('FBIT'),
                                                        Type.Literal('FBOR'),
                                                        Type.Literal('FBOS'),
                                                        Type.Literal('FBSC'),
                                                        Type.Literal('FBTO'),
                                                        Type.Literal('FBUB'),
                                                        Type.Literal('FBUT'),
                                                        Type.Literal('FTOT'),
                                                        Type.Literal('FTUT'),
                                                      ],
                                                      {
                                                        description:
                                                          'Fee/charge type which is being capped',
                                                      },
                                                    ),
                                                    { minItems: 1 },
                                                  ),
                                                  MinMaxType: OBMinMaxType1CodeSchema,
                                                  Notes: Type.Optional(
                                                    Type.Array(
                                                      Type.String({
                                                        minLength: 1,
                                                        maxLength: 2000,
                                                        description:
                                                          'Notes related to Overdraft fee charge cap',
                                                      }),
                                                    ),
                                                  ),
                                                  OtherFeeType: Type.Optional(
                                                    Type.Array(
                                                      Type.Object(
                                                        {
                                                          Code: Type.Optional(OBCodeMnemonicSchema),
                                                          Description: Description3Schema,
                                                          Name: Name4Schema,
                                                        },
                                                        {
                                                          description:
                                                            'Other fee type code which is not available in the standard code set',
                                                        },
                                                      ),
                                                    ),
                                                  ),
                                                },
                                                {
                                                  description:
                                                    'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                                },
                                              ),
                                            ),
                                          ),
                                          OverdraftFeeChargeDetail: Type.Array(
                                            Type.Object(
                                              {
                                                ApplicationFrequency: OBFeeFrequency1Code0Schema,
                                                CalculationFrequency: Type.Optional(
                                                  OBFeeFrequency1Code1Schema,
                                                ),
                                                FeeAmount: Type.Optional(OBAmount12Schema),
                                                FeeRate: Type.Optional(OBRate102Schema),
                                                FeeRateType: Type.Optional(
                                                  OBInterestRateType1Code0Schema,
                                                ),
                                                FeeType: OBOverdraftFeeType1CodeSchema,
                                                IncrementalBorrowingAmount:
                                                  Type.Optional(OBAmount11Schema),
                                                NegotiableIndicator: Type.Optional(
                                                  Type.Boolean({
                                                    description:
                                                      'Indicates whether fee and charges are negotiable',
                                                  }),
                                                ),
                                                Notes: Type.Optional(
                                                  Type.Array(
                                                    Type.String({
                                                      minLength: 1,
                                                      maxLength: 2000,
                                                      description:
                                                        'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                                    }),
                                                  ),
                                                ),
                                                OtherApplicationFrequency:
                                                  Type.Optional(OBOtherCodeType11Schema),
                                                OtherCalculationFrequency:
                                                  Type.Optional(OBOtherCodeType12Schema),
                                                OtherFeeRateType:
                                                  Type.Optional(OBOtherCodeType14Schema),
                                                OtherFeeType:
                                                  Type.Optional(OBOtherCodeType13Schema),
                                                OverdraftControlIndicator: Type.Optional(
                                                  Type.Boolean({
                                                    description:
                                                      "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                                  }),
                                                ),
                                                OverdraftFeeChargeCap: Type.Optional(
                                                  Type.Array(
                                                    Type.Object(
                                                      {
                                                        CappingPeriod:
                                                          Type.Optional(OBPeriod1CodeSchema),
                                                        FeeCapAmount:
                                                          Type.Optional(OBAmount10Schema),
                                                        FeeCapOccurrence:
                                                          Type.Optional(Number0Schema),
                                                        FeeType: Type.Array(
                                                          Type.Union(
                                                            [
                                                              Type.Literal('FBAO'),
                                                              Type.Literal('FBAR'),
                                                              Type.Literal('FBEB'),
                                                              Type.Literal('FBIT'),
                                                              Type.Literal('FBOR'),
                                                              Type.Literal('FBOS'),
                                                              Type.Literal('FBSC'),
                                                              Type.Literal('FBTO'),
                                                              Type.Literal('FBUB'),
                                                              Type.Literal('FBUT'),
                                                              Type.Literal('FTOT'),
                                                              Type.Literal('FTUT'),
                                                            ],
                                                            {
                                                              description:
                                                                'Fee/charge type which is being capped',
                                                            },
                                                          ),
                                                          { minItems: 1 },
                                                        ),
                                                        MinMaxType: OBMinMaxType1CodeSchema,
                                                        Notes: Type.Optional(
                                                          Type.Array(
                                                            Type.String({
                                                              minLength: 1,
                                                              maxLength: 2000,
                                                              description:
                                                                'Notes related to Overdraft fee charge cap',
                                                            }),
                                                          ),
                                                        ),
                                                        OtherFeeType: Type.Optional(
                                                          Type.Array(
                                                            Type.Object(
                                                              {
                                                                Code: Type.Optional(
                                                                  OBCodeMnemonicSchema,
                                                                ),
                                                                Description: Description3Schema,
                                                                Name: Name4Schema,
                                                              },
                                                              {
                                                                description:
                                                                  'Other fee type code which is not available in the standard code set',
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                      },
                                                      {
                                                        description:
                                                          'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                                      },
                                                    ),
                                                  ),
                                                ),
                                              },
                                              { description: 'Details about the fees/charges' },
                                            ),
                                            { minItems: 1 },
                                          ),
                                        },
                                        { description: 'Overdraft fees and charges details' },
                                      ),
                                    ),
                                  ),
                                  OverdraftTierBand: Type.Array(
                                    Type.Object(
                                      {
                                        AgreementLengthMax: Type.Optional(
                                          Type.Integer({
                                            description:
                                              'Specifies the maximum length of a band for a fixed overdraft agreement',
                                          }),
                                        ),
                                        AgreementLengthMin: Type.Optional(
                                          Type.Integer({
                                            description:
                                              'Specifies the minimum length of a band for a fixed overdraft agreement',
                                          }),
                                        ),
                                        AgreementPeriod: Type.Optional(
                                          Type.Union(
                                            [
                                              Type.Literal('PACT'),
                                              Type.Literal('PDAY'),
                                              Type.Literal('PHYR'),
                                              Type.Literal('PMTH'),
                                              Type.Literal('PQTR'),
                                              Type.Literal('PWEK'),
                                              Type.Literal('PYER'),
                                            ],
                                            {
                                              description:
                                                'Specifies the period of a fixed length overdraft agreement',
                                            },
                                          ),
                                        ),
                                        BankGuaranteedIndicator: Type.Optional(
                                          Type.Boolean({
                                            description:
                                              'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it�s part of a government scheme, or whether the rate may vary dependent on the applicant�s circumstances.',
                                          }),
                                        ),
                                        EAR: Type.Optional(
                                          Type.String({
                                            pattern: '^(-?\\d{1,3}){1}(\\.\\d{1,4}){0,1}$',
                                            description:
                                              'EAR means Effective Annual Rate and/or Equivalent Annual Rate (frequently\nused interchangeably), being the actual annual interest rate of an Overdraft.',
                                          }),
                                        ),
                                        Identification: Type.Optional(
                                          Type.String({
                                            minLength: 1,
                                            maxLength: 35,
                                            description:
                                              'Unique and unambiguous identification of a  Tier Band for a overdraft.',
                                          }),
                                        ),
                                        Notes: Type.Optional(
                                          Type.Array(
                                            Type.String({
                                              minLength: 1,
                                              maxLength: 2000,
                                              description:
                                                'Optional additional notes to supplement the Tier/band details',
                                            }),
                                          ),
                                        ),
                                        OverdraftFeesCharges: Type.Optional(
                                          Type.Array(
                                            Type.Object(
                                              {
                                                OverdraftFeeChargeCap: Type.Optional(
                                                  Type.Array(
                                                    Type.Object(
                                                      {
                                                        CappingPeriod:
                                                          Type.Optional(OBPeriod1CodeSchema),
                                                        FeeCapAmount:
                                                          Type.Optional(OBAmount10Schema),
                                                        FeeCapOccurrence:
                                                          Type.Optional(Number0Schema),
                                                        FeeType: Type.Array(
                                                          Type.Union(
                                                            [
                                                              Type.Literal('FBAO'),
                                                              Type.Literal('FBAR'),
                                                              Type.Literal('FBEB'),
                                                              Type.Literal('FBIT'),
                                                              Type.Literal('FBOR'),
                                                              Type.Literal('FBOS'),
                                                              Type.Literal('FBSC'),
                                                              Type.Literal('FBTO'),
                                                              Type.Literal('FBUB'),
                                                              Type.Literal('FBUT'),
                                                              Type.Literal('FTOT'),
                                                              Type.Literal('FTUT'),
                                                            ],
                                                            {
                                                              description:
                                                                'Fee/charge type which is being capped',
                                                            },
                                                          ),
                                                          { minItems: 1 },
                                                        ),
                                                        MinMaxType: OBMinMaxType1CodeSchema,
                                                        Notes: Type.Optional(
                                                          Type.Array(
                                                            Type.String({
                                                              minLength: 1,
                                                              maxLength: 2000,
                                                              description:
                                                                'Notes related to Overdraft fee charge cap',
                                                            }),
                                                          ),
                                                        ),
                                                        OtherFeeType: Type.Optional(
                                                          Type.Array(
                                                            Type.Object(
                                                              {
                                                                Code: Type.Optional(
                                                                  OBCodeMnemonicSchema,
                                                                ),
                                                                Description: Description3Schema,
                                                                Name: Name4Schema,
                                                              },
                                                              {
                                                                description:
                                                                  'Other fee type code which is not available in the standard code set',
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                      },
                                                      {
                                                        description:
                                                          'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                OverdraftFeeChargeDetail: Type.Array(
                                                  Type.Object(
                                                    {
                                                      ApplicationFrequency:
                                                        OBFeeFrequency1Code0Schema,
                                                      CalculationFrequency: Type.Optional(
                                                        OBFeeFrequency1Code1Schema,
                                                      ),
                                                      FeeAmount: Type.Optional(OBAmount12Schema),
                                                      FeeRate: Type.Optional(OBRate102Schema),
                                                      FeeRateType: Type.Optional(
                                                        OBInterestRateType1Code0Schema,
                                                      ),
                                                      FeeType: OBOverdraftFeeType1CodeSchema,
                                                      IncrementalBorrowingAmount:
                                                        Type.Optional(OBAmount11Schema),
                                                      NegotiableIndicator: Type.Optional(
                                                        Type.Boolean({
                                                          description:
                                                            'Indicates whether fee and charges are negotiable',
                                                        }),
                                                      ),
                                                      Notes: Type.Optional(
                                                        Type.Array(
                                                          Type.String({
                                                            minLength: 1,
                                                            maxLength: 2000,
                                                            description:
                                                              'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                                          }),
                                                        ),
                                                      ),
                                                      OtherApplicationFrequency:
                                                        Type.Optional(OBOtherCodeType11Schema),
                                                      OtherCalculationFrequency:
                                                        Type.Optional(OBOtherCodeType12Schema),
                                                      OtherFeeRateType:
                                                        Type.Optional(OBOtherCodeType14Schema),
                                                      OtherFeeType:
                                                        Type.Optional(OBOtherCodeType13Schema),
                                                      OverdraftControlIndicator: Type.Optional(
                                                        Type.Boolean({
                                                          description:
                                                            "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                                        }),
                                                      ),
                                                      OverdraftFeeChargeCap: Type.Optional(
                                                        Type.Array(
                                                          Type.Object(
                                                            {
                                                              CappingPeriod:
                                                                Type.Optional(OBPeriod1CodeSchema),
                                                              FeeCapAmount:
                                                                Type.Optional(OBAmount10Schema),
                                                              FeeCapOccurrence:
                                                                Type.Optional(Number0Schema),
                                                              FeeType: Type.Array(
                                                                Type.Union(
                                                                  [
                                                                    Type.Literal('FBAO'),
                                                                    Type.Literal('FBAR'),
                                                                    Type.Literal('FBEB'),
                                                                    Type.Literal('FBIT'),
                                                                    Type.Literal('FBOR'),
                                                                    Type.Literal('FBOS'),
                                                                    Type.Literal('FBSC'),
                                                                    Type.Literal('FBTO'),
                                                                    Type.Literal('FBUB'),
                                                                    Type.Literal('FBUT'),
                                                                    Type.Literal('FTOT'),
                                                                    Type.Literal('FTUT'),
                                                                  ],
                                                                  {
                                                                    description:
                                                                      'Fee/charge type which is being capped',
                                                                  },
                                                                ),
                                                                { minItems: 1 },
                                                              ),
                                                              MinMaxType: OBMinMaxType1CodeSchema,
                                                              Notes: Type.Optional(
                                                                Type.Array(
                                                                  Type.String({
                                                                    minLength: 1,
                                                                    maxLength: 2000,
                                                                    description:
                                                                      'Notes related to Overdraft fee charge cap',
                                                                  }),
                                                                ),
                                                              ),
                                                              OtherFeeType: Type.Optional(
                                                                Type.Array(
                                                                  Type.Object(
                                                                    {
                                                                      Code: Type.Optional(
                                                                        OBCodeMnemonicSchema,
                                                                      ),
                                                                      Description:
                                                                        Description3Schema,
                                                                      Name: Name4Schema,
                                                                    },
                                                                    {
                                                                      description:
                                                                        'Other fee type code which is not available in the standard code set',
                                                                    },
                                                                  ),
                                                                ),
                                                              ),
                                                            },
                                                            {
                                                              description:
                                                                'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                    },
                                                    {
                                                      description: 'Details about the fees/charges',
                                                    },
                                                  ),
                                                  { minItems: 1 },
                                                ),
                                              },
                                              { description: 'Overdraft fees and charges' },
                                            ),
                                          ),
                                        ),
                                        OverdraftInterestChargingCoverage: Type.Optional(
                                          Type.Union(
                                            [
                                              Type.Literal('INBA'),
                                              Type.Literal('INTI'),
                                              Type.Literal('INWH'),
                                            ],
                                            {
                                              description:
                                                'Refers to which interest rate is applied when interests are tiered. For example, if an overdraft balance is �2k and the interest tiers are:- 0-�500 0.1%, 500-1000 0.2%, 1000-10000 0.5%, then the applicable interest rate could either be 0.5% of the entire balance (since the account balance sits in the top interest tier) or (0.1%*500)+(0.2%*500)+(0.5%*1000). In the 1st situation, we say the interest is applied to the �Whole� of the account balance,  and in the 2nd that it is �Tiered�.',
                                            },
                                          ),
                                        ),
                                        TierValueMax: Type.Optional(
                                          Type.String({
                                            pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                            description: 'Maximum value of Overdraft Tier/Band',
                                          }),
                                        ),
                                        TierValueMin: Type.String({
                                          pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                                          description: 'Minimum value of Overdraft Tier/Band',
                                        }),
                                      },
                                      {
                                        description:
                                          'Provides overdraft details for a specific tier or band',
                                      },
                                    ),
                                    { minItems: 1 },
                                  ),
                                  OverdraftType: Type.Optional(
                                    Type.Union(
                                      [
                                        Type.Literal('OVCO'),
                                        Type.Literal('OVOD'),
                                        Type.Literal('OVOT'),
                                      ],
                                      {
                                        description:
                                          "An overdraft can either be 'committed' which means that the facility cannot be withdrawn without reasonable notification before it's agreed end date, or 'on demand' which means that the financial institution can demand repayment at any point in time.",
                                      },
                                    ),
                                  ),
                                  TierBandMethod: Type.Union(
                                    [
                                      Type.Literal('INBA'),
                                      Type.Literal('INTI'),
                                      Type.Literal('INWH'),
                                    ],
                                    {
                                      description:
                                        "The methodology of how overdraft is charged. It can be:\n'Whole'  Where the same charge/rate is applied to the entirety of the overdraft balance (where charges are applicable). \n'Tiered' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount tiers defined by the lending financial organisation\n'Banded' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount bands defined by a government organisation.",
                                    },
                                  ),
                                },
                                { description: 'Tier band set details' },
                              ),
                              { minItems: 1 },
                            ),
                          },
                          { description: 'Borrowing details' },
                        ),
                      ),
                      ProductDetails: Type.Optional(
                        Type.Object({
                          FeeFreeLength: Type.Optional(
                            Type.Integer({
                              description: 'The length/duration of the fee free period',
                            }),
                          ),
                          FeeFreeLengthPeriod: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('PACT'),
                                Type.Literal('PDAY'),
                                Type.Literal('PHYR'),
                                Type.Literal('PMTH'),
                                Type.Literal('PQTR'),
                                Type.Literal('PWEK'),
                                Type.Literal('PYER'),
                              ],
                              {
                                description:
                                  'The unit of period (days, weeks, months etc.) of the promotional length',
                              },
                            ),
                          ),
                          MonthlyMaximumCharge: Type.Optional(
                            Type.String({
                              pattern: '^(-?\\d{1,14}){1}(\\.\\d{1,4}){0,1}$',
                              description:
                                'The maximum relevant charges that could accrue as defined fully in Part 7 of the CMA order',
                            }),
                          ),
                          Notes: Type.Optional(
                            Type.Array(
                              Type.String({
                                minLength: 1,
                                maxLength: 2000,
                                description:
                                  'Optional additional notes to supplement the Core product details',
                              }),
                            ),
                          ),
                          OtherSegment: Type.Optional(OBOtherCodeType10Schema),
                          Segment: Type.Optional(
                            Type.Array(
                              Type.Union(
                                [
                                  Type.Literal('GEAS'),
                                  Type.Literal('GEBA'),
                                  Type.Literal('GEBR'),
                                  Type.Literal('GEBU'),
                                  Type.Literal('GECI'),
                                  Type.Literal('GECS'),
                                  Type.Literal('GEFB'),
                                  Type.Literal('GEFG'),
                                  Type.Literal('GEG'),
                                  Type.Literal('GEGR'),
                                  Type.Literal('GEGS'),
                                  Type.Literal('GEOT'),
                                  Type.Literal('GEOV'),
                                  Type.Literal('GEPA'),
                                  Type.Literal('GEPR'),
                                  Type.Literal('GERE'),
                                  Type.Literal('GEST'),
                                  Type.Literal('GEYA'),
                                  Type.Literal('GEYO'),
                                  Type.Literal('PSCA'),
                                  Type.Literal('PSES'),
                                  Type.Literal('PSNC'),
                                  Type.Literal('PSNP'),
                                  Type.Literal('PSRG'),
                                  Type.Literal('PSSS'),
                                  Type.Literal('PSST'),
                                  Type.Literal('PSSW'),
                                ],
                                {
                                  description:
                                    'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd ',
                                },
                              ),
                            ),
                          ),
                        }),
                      ),
                      Repayment: Type.Optional(
                        Type.Object(
                          {
                            AmountType: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('RABD'),
                                  Type.Literal('RABL'),
                                  Type.Literal('RACI'),
                                  Type.Literal('RAFC'),
                                  Type.Literal('RAIO'),
                                  Type.Literal('RALT'),
                                  Type.Literal('USOT'),
                                ],
                                {
                                  description:
                                    'The repayment is for paying just the interest only or both interest and capital or bullet amount or balance to date etc',
                                },
                              ),
                            ),
                            Notes: Type.Optional(
                              Type.Array(
                                Type.String({
                                  minLength: 1,
                                  maxLength: 2000,
                                  description:
                                    'Optional additional notes to supplement the Repayment',
                                }),
                              ),
                            ),
                            OtherAmountType: Type.Optional(
                              Type.Object(
                                {
                                  Code: Type.Optional(OBCodeMnemonicSchema),
                                  Description: Description3Schema,
                                  Name: Name4Schema,
                                },
                                {
                                  description:
                                    'Other amount type which is not in the standard code list',
                                },
                              ),
                            ),
                            OtherRepaymentFrequency: Type.Optional(
                              Type.Object(
                                {
                                  Code: Type.Optional(OBCodeMnemonicSchema),
                                  Description: Description3Schema,
                                  Name: Name4Schema,
                                },
                                {
                                  description:
                                    'Other repayment frequency which is not in the standard code list',
                                },
                              ),
                            ),
                            OtherRepaymentType: Type.Optional(
                              Type.Object(
                                {
                                  Code: Type.Optional(OBCodeMnemonicSchema),
                                  Description: Description3Schema,
                                  Name: Name4Schema,
                                },
                                {
                                  description:
                                    'Other repayment type which is not in the standard code list',
                                },
                              ),
                            ),
                            RepaymentFeeCharges: Type.Optional(
                              Type.Object(
                                {
                                  RepaymentFeeChargeCap: Type.Optional(
                                    Type.Array(
                                      Type.Object(
                                        {
                                          CappingPeriod: Type.Optional(OBPeriod1CodeSchema),
                                          FeeCapAmount: Type.Optional(OBAmount14Schema),
                                          FeeCapOccurrence: Type.Optional(Number1Schema),
                                          FeeType: Type.Array(
                                            Type.Union(
                                              [
                                                Type.Literal('FEPF'),
                                                Type.Literal('FTOT'),
                                                Type.Literal('FYAF'),
                                                Type.Literal('FYAM'),
                                                Type.Literal('FYAQ'),
                                                Type.Literal('FYCP'),
                                                Type.Literal('FYDB'),
                                                Type.Literal('FYMI'),
                                                Type.Literal('FYXX'),
                                              ],
                                              {
                                                description:
                                                  'Fee/charge type which is being capped',
                                              },
                                            ),
                                            { minItems: 1 },
                                          ),
                                          MinMaxType: OBMinMaxType1CodeSchema,
                                          Notes: Type.Optional(
                                            Type.Array(
                                              Type.String({
                                                minLength: 1,
                                                maxLength: 2000,
                                                description:
                                                  'Free text for adding  extra details for fee charge cap',
                                              }),
                                            ),
                                          ),
                                          OtherFeeType: Type.Optional(
                                            Type.Array(
                                              Type.Object(
                                                {
                                                  Code: Type.Optional(OBCodeMnemonicSchema),
                                                  Description: Description3Schema,
                                                  Name: Name4Schema,
                                                },
                                                {
                                                  description:
                                                    'Other fee type code which is not available in the standard code set',
                                                },
                                              ),
                                            ),
                                          ),
                                        },
                                        {
                                          description:
                                            'RepaymentFeeChargeCap sets daily, weekly, monthly, yearly limits on the fees that are charged',
                                        },
                                      ),
                                    ),
                                  ),
                                  RepaymentFeeChargeDetail: Type.Array(
                                    Type.Object(
                                      {
                                        ApplicationFrequency: OBFeeFrequency1Code2Schema,
                                        CalculationFrequency: OBFeeFrequency1Code3Schema,
                                        FeeAmount: Type.Optional(OBAmount13Schema),
                                        FeeRate: Type.Optional(OBRate112Schema),
                                        FeeRateType: Type.Optional(OBInterestRateType1Code1Schema),
                                        FeeType: OBFeeType1CodeSchema,
                                        NegotiableIndicator: Type.Optional(
                                          Type.Boolean({
                                            description:
                                              'Fee/charge which is usually negotiable rather than a fixed amount',
                                          }),
                                        ),
                                        Notes: Type.Optional(
                                          Type.Array(
                                            Type.String({
                                              minLength: 1,
                                              maxLength: 2000,
                                              description:
                                                'Optional additional notes to supplement the fee/charge details.',
                                            }),
                                          ),
                                        ),
                                        OtherApplicationFrequency:
                                          Type.Optional(OBOtherCodeType16Schema),
                                        OtherCalculationFrequency:
                                          Type.Optional(OBOtherCodeType17Schema),
                                        OtherFeeRateType: Type.Optional(OBOtherCodeType18Schema),
                                        OtherFeeType: Type.Optional(
                                          OBOtherFeeChargeDetailTypeSchema,
                                        ),
                                      },
                                      {
                                        description:
                                          'Details about specific fees/charges that are applied for repayment',
                                      },
                                    ),
                                    { minItems: 1 },
                                  ),
                                },
                                {
                                  description:
                                    'Applicable fee/charges for repayment such as prepayment, full early repayment or non repayment.',
                                },
                              ),
                            ),
                            RepaymentFrequency: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('SMDA'),
                                  Type.Literal('SMFL'),
                                  Type.Literal('SMFO'),
                                  Type.Literal('SMHY'),
                                  Type.Literal('SMMO'),
                                  Type.Literal('SMOT'),
                                  Type.Literal('SMQU'),
                                  Type.Literal('SMWE'),
                                  Type.Literal('SMYE'),
                                ],
                                { description: 'Repayment frequency' },
                              ),
                            ),
                            RepaymentHoliday: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    MaxHolidayLength: Type.Optional(
                                      Type.Integer({
                                        description:
                                          'The maximum length/duration of a Repayment Holiday',
                                      }),
                                    ),
                                    MaxHolidayPeriod: Type.Optional(
                                      Type.Union(
                                        [
                                          Type.Literal('PACT'),
                                          Type.Literal('PDAY'),
                                          Type.Literal('PHYR'),
                                          Type.Literal('PMTH'),
                                          Type.Literal('PQTR'),
                                          Type.Literal('PWEK'),
                                          Type.Literal('PYER'),
                                        ],
                                        {
                                          description:
                                            'The unit of period (days, weeks, months etc.) of the repayment holiday',
                                        },
                                      ),
                                    ),
                                    Notes: Type.Optional(
                                      Type.Array(
                                        Type.String({
                                          minLength: 1,
                                          maxLength: 2000,
                                          description:
                                            'Free text for adding details for repayment holiday',
                                        }),
                                      ),
                                    ),
                                  },
                                  { description: 'Details of capital repayment holiday if any' },
                                ),
                              ),
                            ),
                            RepaymentType: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('USBA'),
                                  Type.Literal('USBU'),
                                  Type.Literal('USCI'),
                                  Type.Literal('USCS'),
                                  Type.Literal('USER'),
                                  Type.Literal('USFA'),
                                  Type.Literal('USFB'),
                                  Type.Literal('USFI'),
                                  Type.Literal('USIO'),
                                  Type.Literal('USOT'),
                                  Type.Literal('USPF'),
                                  Type.Literal('USRW'),
                                  Type.Literal('USSL'),
                                ],
                                { description: 'Repayment type' },
                              ),
                            ),
                          },
                          { description: 'Repayment details of the Loan product' },
                        ),
                      ),
                      SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
                    },
                    { description: 'Other product type details associated with the account.' },
                  ),
                ),
                PCA: Type.Optional(OBPCAData1Schema),
                ProductId: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 40,
                    description:
                      'The unique ID that has been internally assigned by the financial institution to each of the current account banking products they market to their retail and/or small to medium enterprise (SME) customers.',
                  }),
                ),
                ProductName: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 350,
                    description:
                      'The name of the Product used for marketing purposes from a customer perspective. I.e. what the customer would recognise.',
                  }),
                ),
                ProductType: Type.Union(
                  [
                    Type.Literal('BusinessCurrentAccount'),
                    Type.Literal('CommercialCreditCard'),
                    Type.Literal('Other'),
                    Type.Literal('PersonalCurrentAccount'),
                    Type.Literal('SMELoan'),
                  ],
                  {
                    description:
                      'Product type : Personal Current Account, Business Current Account',
                  },
                ),
                SecondaryProductId: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 70,
                    description:
                      'Any secondary Identification which  supports Product Identifier to uniquely identify the current account banking products.',
                  }),
                ),
              },
              { description: 'Product details associated with the Account' },
            ),
          ),
        ),
      },
      { description: 'Aligning with the read write specs structure.' },
    ),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  {
    ref: 'OBReadProduct2',
    additionalProperties: false,
    description: 'Product details of Other Product which is not avaiable in the standard list',
  },
)

export type OBReadProduct2 = Static<typeof OBReadProduct2Schema>

export const ScheduledPaymentDateTimeSchema = Type.String({
  ref: 'ScheduledPaymentDateTime',
  format: 'date-time',
  description:
    'The date on which the scheduled payment will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type ScheduledPaymentDateTime = Static<typeof ScheduledPaymentDateTimeSchema>

export const ScheduledPaymentIdSchema = Type.String({
  ref: 'ScheduledPaymentId',
  minLength: 1,
  maxLength: 40,
  description:
    'A unique and immutable identifier used to identify the scheduled payment resource. This identifier has no meaning to the account owner.',
})

export type ScheduledPaymentId = Static<typeof ScheduledPaymentIdSchema>

export const OBScheduledPayment3Schema = Type.Object(
  {
    AccountId: AccountIdSchema,
    CreditorAccount: Type.Optional(OBCashAccount51Schema),
    CreditorAgent: Type.Optional(OBBranchAndFinancialInstitutionIdentification51Schema),
    DebtorReference: Type.Optional(DebtorReferenceSchema),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmount1Schema,
    Reference: Type.Optional(ReferenceSchema),
    ScheduledPaymentDateTime: ScheduledPaymentDateTimeSchema,
    ScheduledPaymentId: Type.Optional(ScheduledPaymentIdSchema),
    ScheduledType: OBExternalScheduleType1CodeSchema,
  },
  { ref: 'OBScheduledPayment3', additionalProperties: false },
)

export type OBScheduledPayment3 = Static<typeof OBScheduledPayment3Schema>

export const OBReadScheduledPayment3Schema = Type.Object(
  {
    Data: Type.Object({ ScheduledPayment: Type.Optional(Type.Array(OBScheduledPayment3Schema)) }),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBReadScheduledPayment3', additionalProperties: false },
)

export type OBReadScheduledPayment3 = Static<typeof OBReadScheduledPayment3Schema>

export const StandingOrderIdSchema = Type.String({
  ref: 'StandingOrderId',
  minLength: 1,
  maxLength: 40,
  description:
    'A unique and immutable identifier used to identify the standing order resource. This identifier has no meaning to the account owner.',
})

export type StandingOrderId = Static<typeof StandingOrderIdSchema>

export const OBStandingOrder6Schema = Type.Object(
  {
    AccountId: AccountIdSchema,
    CreditorAccount: Type.Optional(OBCashAccount51Schema),
    CreditorAgent: Type.Optional(OBBranchAndFinancialInstitutionIdentification51Schema),
    FinalPaymentAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmount4Schema),
    FinalPaymentDateTime: Type.Optional(FinalPaymentDateTimeSchema),
    FirstPaymentAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmount2Schema),
    FirstPaymentDateTime: Type.Optional(FirstPaymentDateTimeSchema),
    Frequency: Frequency1Schema,
    LastPaymentAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmount11Schema),
    LastPaymentDateTime: Type.Optional(LastPaymentDateTimeSchema),
    NextPaymentAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmount3Schema),
    NextPaymentDateTime: Type.Optional(NextPaymentDateTimeSchema),
    NumberOfPayments: Type.Optional(NumberOfPaymentsSchema),
    Reference: Type.Optional(ReferenceSchema),
    StandingOrderId: Type.Optional(StandingOrderIdSchema),
    StandingOrderStatusCode: Type.Optional(OBExternalStandingOrderStatus1CodeSchema),
    SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
  },
  { ref: 'OBStandingOrder6', additionalProperties: false },
)

export type OBStandingOrder6 = Static<typeof OBStandingOrder6Schema>

export const OBReadStandingOrder6Schema = Type.Object(
  {
    Data: Type.Object({ StandingOrder: Type.Optional(Type.Array(OBStandingOrder6Schema)) }),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBReadStandingOrder6', additionalProperties: false },
)

export type OBReadStandingOrder6 = Static<typeof OBReadStandingOrder6Schema>

export const OBReadStatement2Schema = Type.Object(
  {
    Data: OBReadDataStatement2Schema,
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBReadStatement2', additionalProperties: false },
)

export type OBReadStatement2 = Static<typeof OBReadStatement2Schema>

export const OBReadTransaction6Schema = Type.Object(
  {
    Data: OBReadDataTransaction6Schema,
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBReadTransaction6', additionalProperties: false },
)

export type OBReadTransaction6 = Static<typeof OBReadTransaction6Schema>

export const OBScheduledPayment3BasicSchema = Type.Object(
  {
    AccountId: AccountIdSchema,
    DebtorReference: Type.Optional(DebtorReferenceSchema),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmount1Schema,
    Reference: Type.Optional(ReferenceSchema),
    ScheduledPaymentDateTime: ScheduledPaymentDateTimeSchema,
    ScheduledPaymentId: Type.Optional(ScheduledPaymentIdSchema),
    ScheduledType: OBExternalScheduleType1CodeSchema,
  },
  { ref: 'OBScheduledPayment3Basic', additionalProperties: false },
)

export type OBScheduledPayment3Basic = Static<typeof OBScheduledPayment3BasicSchema>

export const OBScheduledPayment3DetailSchema = Type.Object(
  {
    AccountId: AccountIdSchema,
    CreditorAccount: OBCashAccount51Schema,
    CreditorAgent: Type.Optional(OBBranchAndFinancialInstitutionIdentification51Schema),
    DebtorReference: Type.Optional(DebtorReferenceSchema),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmount1Schema,
    Reference: Type.Optional(ReferenceSchema),
    ScheduledPaymentDateTime: ScheduledPaymentDateTimeSchema,
    ScheduledPaymentId: Type.Optional(ScheduledPaymentIdSchema),
    ScheduledType: OBExternalScheduleType1CodeSchema,
  },
  { ref: 'OBScheduledPayment3Detail', additionalProperties: false },
)

export type OBScheduledPayment3Detail = Static<typeof OBScheduledPayment3DetailSchema>

export const OBStandingOrder6BasicSchema = Type.Object(
  {
    AccountId: AccountIdSchema,
    FinalPaymentAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmount4Schema),
    FinalPaymentDateTime: Type.Optional(FinalPaymentDateTimeSchema),
    FirstPaymentAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmount2Schema),
    FirstPaymentDateTime: Type.Optional(FirstPaymentDateTimeSchema),
    Frequency: Frequency1Schema,
    LastPaymentAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmount11Schema),
    LastPaymentDateTime: Type.Optional(LastPaymentDateTimeSchema),
    NextPaymentAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmount3Schema),
    NextPaymentDateTime: Type.Optional(NextPaymentDateTimeSchema),
    NumberOfPayments: Type.Optional(NumberOfPaymentsSchema),
    Reference: Type.Optional(ReferenceSchema),
    StandingOrderId: Type.Optional(StandingOrderIdSchema),
    StandingOrderStatusCode: Type.Optional(OBExternalStandingOrderStatus1CodeSchema),
    SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
  },
  { ref: 'OBStandingOrder6Basic', additionalProperties: false },
)

export type OBStandingOrder6Basic = Static<typeof OBStandingOrder6BasicSchema>

export const OBStandingOrder6DetailSchema = Type.Object(
  {
    AccountId: AccountIdSchema,
    CreditorAccount: OBCashAccount51Schema,
    CreditorAgent: Type.Optional(OBBranchAndFinancialInstitutionIdentification51Schema),
    FinalPaymentAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmount4Schema),
    FinalPaymentDateTime: Type.Optional(FinalPaymentDateTimeSchema),
    FirstPaymentAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmount2Schema),
    FirstPaymentDateTime: Type.Optional(FirstPaymentDateTimeSchema),
    Frequency: Frequency1Schema,
    LastPaymentAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmount11Schema),
    LastPaymentDateTime: Type.Optional(LastPaymentDateTimeSchema),
    NextPaymentAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmount3Schema),
    NextPaymentDateTime: Type.Optional(NextPaymentDateTimeSchema),
    NumberOfPayments: Type.Optional(NumberOfPaymentsSchema),
    Reference: Type.Optional(ReferenceSchema),
    StandingOrderId: Type.Optional(StandingOrderIdSchema),
    StandingOrderStatusCode: Type.Optional(OBExternalStandingOrderStatus1CodeSchema),
    SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
  },
  { ref: 'OBStandingOrder6Detail', additionalProperties: false },
)

export type OBStandingOrder6Detail = Static<typeof OBStandingOrder6DetailSchema>

export const OBStatement2BasicSchema = Type.Object(
  {
    AccountId: AccountIdSchema,
    CreationDateTime: CreationDateTimeSchema,
    EndDateTime: EndDateTimeSchema,
    StartDateTime: StartDateTimeSchema,
    StatementBenefit: Type.Optional(
      Type.Array(
        Type.Object(
          {
            Amount: OBActiveOrHistoricCurrencyAndAmount5Schema,
            Type: OBExternalStatementBenefitType1CodeSchema,
          },
          {
            description:
              'Set of elements used to provide details of a benefit or reward amount for the statement resource.',
          },
        ),
      ),
    ),
    StatementDateTime: Type.Optional(
      Type.Array(
        Type.Object(
          { DateTime: DateTimeSchema, Type: OBExternalStatementDateTimeType1CodeSchema },
          {
            description:
              'Set of elements used to provide details of a generic date time for the statement resource.',
          },
        ),
      ),
    ),
    StatementDescription: Type.Optional(
      Type.Array(
        Type.String({
          minLength: 1,
          maxLength: 500,
          description: 'Other descriptions that may be available for the statement resource.',
        }),
      ),
    ),
    StatementFee: Type.Optional(
      Type.Array(
        Type.Object(
          {
            Amount: OBActiveOrHistoricCurrencyAndAmount6Schema,
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Description: Type.Optional(Description1Schema),
            Frequency: Type.Optional(OBExternalStatementFeeFrequency1CodeSchema),
            Rate: Type.Optional(OBRate10Schema),
            RateType: Type.Optional(OBExternalStatementFeeRateType1CodeSchema),
            Type: OBExternalStatementFeeType1CodeSchema,
          },
          {
            description:
              'Set of elements used to provide details of a fee for the statement resource.',
          },
        ),
      ),
    ),
    StatementId: Type.Optional(StatementIdSchema),
    StatementInterest: Type.Optional(
      Type.Array(
        Type.Object(
          {
            Amount: OBActiveOrHistoricCurrencyAndAmount7Schema,
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Description: Type.Optional(Description2Schema),
            Frequency: Type.Optional(OBExternalStatementInterestFrequency1CodeSchema),
            Rate: Type.Optional(OBRate11Schema),
            RateType: Type.Optional(OBExternalStatementInterestRateType1CodeSchema),
            Type: OBExternalStatementInterestType1CodeSchema,
          },
          {
            description:
              'Set of elements used to provide details of a generic interest amount related to the statement resource.',
          },
        ),
      ),
    ),
    StatementRate: Type.Optional(
      Type.Array(
        Type.Object(
          { Rate: RateSchema, Type: OBExternalStatementRateType1CodeSchema },
          {
            description:
              'Set of elements used to provide details of a generic rate related to the statement resource.',
          },
        ),
      ),
    ),
    StatementReference: Type.Optional(StatementReferenceSchema),
    StatementValue: Type.Optional(
      Type.Array(
        Type.Object(
          { Type: OBExternalStatementValueType1CodeSchema, Value: ValueSchema },
          {
            description:
              'Set of elements used to provide details of a generic number value related to the statement resource.',
          },
        ),
      ),
    ),
    Type: OBExternalStatementType1CodeSchema,
  },
  {
    ref: 'OBStatement2Basic',
    additionalProperties: false,
    description: 'Provides further details on a statement resource.',
  },
)

export type OBStatement2Basic = Static<typeof OBStatement2BasicSchema>

export const OBStatement2DetailSchema = Type.Object(
  {
    AccountId: AccountIdSchema,
    CreationDateTime: CreationDateTimeSchema,
    EndDateTime: EndDateTimeSchema,
    StartDateTime: StartDateTimeSchema,
    StatementAmount: Type.Optional(
      Type.Array(
        Type.Object(
          {
            Amount: OBActiveOrHistoricCurrencyAndAmount8Schema,
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Type: OBExternalStatementAmountType1CodeSchema,
          },
          {
            description:
              'Set of elements used to provide details of a generic amount for the statement resource.',
          },
        ),
      ),
    ),
    StatementBenefit: Type.Optional(
      Type.Array(
        Type.Object(
          {
            Amount: OBActiveOrHistoricCurrencyAndAmount5Schema,
            Type: OBExternalStatementBenefitType1CodeSchema,
          },
          {
            description:
              'Set of elements used to provide details of a benefit or reward amount for the statement resource.',
          },
        ),
      ),
    ),
    StatementDateTime: Type.Optional(
      Type.Array(
        Type.Object(
          { DateTime: DateTimeSchema, Type: OBExternalStatementDateTimeType1CodeSchema },
          {
            description:
              'Set of elements used to provide details of a generic date time for the statement resource.',
          },
        ),
      ),
    ),
    StatementDescription: Type.Optional(
      Type.Array(
        Type.String({
          minLength: 1,
          maxLength: 500,
          description: 'Other descriptions that may be available for the statement resource.',
        }),
      ),
    ),
    StatementFee: Type.Optional(
      Type.Array(
        Type.Object(
          {
            Amount: OBActiveOrHistoricCurrencyAndAmount6Schema,
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Description: Type.Optional(Description1Schema),
            Frequency: Type.Optional(OBExternalStatementFeeFrequency1CodeSchema),
            Rate: Type.Optional(OBRate10Schema),
            RateType: Type.Optional(OBExternalStatementFeeRateType1CodeSchema),
            Type: OBExternalStatementFeeType1CodeSchema,
          },
          {
            description:
              'Set of elements used to provide details of a fee for the statement resource.',
          },
        ),
      ),
    ),
    StatementId: Type.Optional(StatementIdSchema),
    StatementInterest: Type.Optional(
      Type.Array(
        Type.Object(
          {
            Amount: OBActiveOrHistoricCurrencyAndAmount7Schema,
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Description: Type.Optional(Description2Schema),
            Frequency: Type.Optional(OBExternalStatementInterestFrequency1CodeSchema),
            Rate: Type.Optional(OBRate11Schema),
            RateType: Type.Optional(OBExternalStatementInterestRateType1CodeSchema),
            Type: OBExternalStatementInterestType1CodeSchema,
          },
          {
            description:
              'Set of elements used to provide details of a generic interest amount related to the statement resource.',
          },
        ),
      ),
    ),
    StatementRate: Type.Optional(
      Type.Array(
        Type.Object(
          { Rate: RateSchema, Type: OBExternalStatementRateType1CodeSchema },
          {
            description:
              'Set of elements used to provide details of a generic rate related to the statement resource.',
          },
        ),
      ),
    ),
    StatementReference: Type.Optional(StatementReferenceSchema),
    StatementValue: Type.Optional(
      Type.Array(
        Type.Object(
          { Type: OBExternalStatementValueType1CodeSchema, Value: ValueSchema },
          {
            description:
              'Set of elements used to provide details of a generic number value related to the statement resource.',
          },
        ),
      ),
    ),
    Type: OBExternalStatementType1CodeSchema,
  },
  {
    ref: 'OBStatement2Detail',
    additionalProperties: false,
    description: 'Provides further details on a statement resource.',
  },
)

export type OBStatement2Detail = Static<typeof OBStatement2DetailSchema>

export const OBTransaction6BasicSchema = Type.Object(
  {
    AccountId: AccountIdSchema,
    AddressLine: Type.Optional(AddressLineSchema),
    Amount: OBActiveOrHistoricCurrencyAndAmount9Schema,
    BankTransactionCode: Type.Optional(OBBankTransactionCodeStructure1Schema),
    BookingDateTime: BookingDateTimeSchema,
    CardInstrument: Type.Optional(OBTransactionCardInstrument1Schema),
    ChargeAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmount10Schema),
    CreditDebitIndicator: OBCreditDebitCode1Schema,
    CurrencyExchange: Type.Optional(OBCurrencyExchange5Schema),
    ProprietaryBankTransactionCode: Type.Optional(ProprietaryBankTransactionCodeStructure1Schema),
    StatementReference: Type.Optional(Type.Array(StatementReferenceSchema)),
    Status: OBEntryStatus1CodeSchema,
    SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
    TransactionId: Type.Optional(TransactionIdSchema),
    TransactionMutability: Type.Optional(OBTransactionMutability1CodeSchema),
    TransactionReference: Type.Optional(TransactionReferenceSchema),
    ValueDateTime: Type.Optional(ValueDateTimeSchema),
  },
  {
    ref: 'OBTransaction6Basic',
    additionalProperties: false,
    description: 'Provides further details on an entry in the report.',
  },
)

export type OBTransaction6Basic = Static<typeof OBTransaction6BasicSchema>

export const OBTransaction6DetailSchema = Type.Object(
  {
    AccountId: AccountIdSchema,
    AddressLine: Type.Optional(AddressLineSchema),
    Amount: OBActiveOrHistoricCurrencyAndAmount9Schema,
    Balance: Type.Optional(OBTransactionCashBalanceSchema),
    BankTransactionCode: Type.Optional(OBBankTransactionCodeStructure1Schema),
    BookingDateTime: BookingDateTimeSchema,
    CardInstrument: Type.Optional(OBTransactionCardInstrument1Schema),
    ChargeAmount: Type.Optional(OBActiveOrHistoricCurrencyAndAmount10Schema),
    CreditDebitIndicator: OBCreditDebitCode1Schema,
    CreditorAccount: Type.Optional(OBCashAccount60Schema),
    CreditorAgent: Type.Optional(OBBranchAndFinancialInstitutionIdentification61Schema),
    CurrencyExchange: Type.Optional(OBCurrencyExchange5Schema),
    DebtorAccount: Type.Optional(OBCashAccount61Schema),
    DebtorAgent: Type.Optional(OBBranchAndFinancialInstitutionIdentification62Schema),
    MerchantDetails: Type.Optional(OBMerchantDetails1Schema),
    ProprietaryBankTransactionCode: Type.Optional(ProprietaryBankTransactionCodeStructure1Schema),
    StatementReference: Type.Optional(Type.Array(StatementReferenceSchema)),
    Status: OBEntryStatus1CodeSchema,
    SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
    TransactionId: Type.Optional(TransactionIdSchema),
    TransactionInformation: Type.Optional(TransactionInformationSchema),
    TransactionMutability: Type.Optional(OBTransactionMutability1CodeSchema),
    TransactionReference: Type.Optional(TransactionReferenceSchema),
    ValueDateTime: Type.Optional(ValueDateTimeSchema),
  },
  {
    ref: 'OBTransaction6Detail',
    additionalProperties: false,
    description: 'Provides further details on an entry in the report.',
  },
)

export type OBTransaction6Detail = Static<typeof OBTransaction6DetailSchema>

export const AccountIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AuthorizationParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ConsentIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FromBookingDateTimeParamParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const FromStatementDateTimeParamParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const StatementIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ToBookingDateTimeParamParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const ToStatementDateTimeParamParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const XCustomerUserAgentParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XFapiAuthDateParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      pattern:
        '^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \\d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \\d{4} \\d{2}:\\d{2}:\\d{2} (GMT|UTC)$',
    }),
  ),
)
export const XFapiCustomerIpAddressParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XFapiInteractionIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XIdempotencyKeyParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^(?!\\s)(.*)(\\S)$', maxLength: 40 })),
)
export const XJwsSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const PSUOAuth2SecuritySecurityScheme = {
  description:
    'OAuth flow, it is required when the PSU needs to perform SCA with the ASPSP when a TPP wants to access an ASPSP resource owned by the PSU',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://authserver.example/authorization',
      scopes: { accounts: 'Ability to read Accounts information' },
      tokenUrl: 'https://authserver.example/token',
    },
  },
  type: 'oauth2',
}
export const TPPOAuth2SecuritySecurityScheme = {
  description: 'TPP client credential authorisation flow with the ASPSP',
  flows: {
    clientCredentials: {
      scopes: { accounts: 'Ability to read Accounts information' },
      tokenUrl: 'https://authserver.example/token',
    },
  },
  type: 'oauth2',
}

export const _200AccountAccessConsentsConsentIdReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadConsentResponse1Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadConsentResponse1Schema)) },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadConsentResponse1Schema)),
    },
  },
  description: 'Account Access Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200AccountsAccountIdBalancesReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadBalance1Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadBalance1Schema)) },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadBalance1Schema)),
    },
  },
  description: 'Balances Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200AccountsAccountIdBeneficiariesReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadBeneficiary5Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadBeneficiary5Schema)) },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadBeneficiary5Schema)),
    },
  },
  description: 'Beneficiaries Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200AccountsAccountIdDirectDebitsReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadDirectDebit2Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadDirectDebit2Schema)) },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadDirectDebit2Schema)),
    },
  },
  description: 'Direct Debits Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200AccountsAccountIdOffersReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadOffer1Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadOffer1Schema)) },
    'application/json; charset=utf-8': { schema: resolver(toStandardSchemaV1(OBReadOffer1Schema)) },
  },
  description: 'Offers Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200AccountsAccountIdPartiesReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadParty3Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadParty3Schema)) },
    'application/json; charset=utf-8': { schema: resolver(toStandardSchemaV1(OBReadParty3Schema)) },
  },
  description: 'Parties Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200AccountsAccountIdPartyReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadParty2Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadParty2Schema)) },
    'application/json; charset=utf-8': { schema: resolver(toStandardSchemaV1(OBReadParty2Schema)) },
  },
  description: 'Parties Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200AccountsAccountIdProductReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadProduct2Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadProduct2Schema)) },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadProduct2Schema)),
    },
  },
  description: 'Products Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200AccountsAccountIdReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadAccount6Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadAccount6Schema)) },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadAccount6Schema)),
    },
  },
  description: 'Accounts Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200AccountsAccountIdScheduledPaymentsReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadScheduledPayment3Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadScheduledPayment3Schema)) },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadScheduledPayment3Schema)),
    },
  },
  description: 'Scheduled Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200AccountsAccountIdStandingOrdersReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadStandingOrder6Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadStandingOrder6Schema)) },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadStandingOrder6Schema)),
    },
  },
  description: 'Standing Orders Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200AccountsAccountIdStatementsReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadStatement2Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadStatement2Schema)) },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadStatement2Schema)),
    },
  },
  description: 'Statements Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200AccountsAccountIdStatementsStatementIdFileReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(FileSchema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(FileSchema)) },
    'application/json; charset=utf-8': { schema: resolver(toStandardSchemaV1(FileSchema)) },
  },
  description: 'Statements Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200AccountsAccountIdStatementsStatementIdReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadStatement2Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadStatement2Schema)) },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadStatement2Schema)),
    },
  },
  description: 'Statements Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200AccountsAccountIdStatementsStatementIdTransactionsReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadTransaction6Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadTransaction6Schema)) },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadTransaction6Schema)),
    },
  },
  description: 'Transactions Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200AccountsAccountIdTransactionsReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadTransaction6Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadTransaction6Schema)) },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadTransaction6Schema)),
    },
  },
  description: 'Transactions Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200AccountsReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadAccount6Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadAccount6Schema)) },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadAccount6Schema)),
    },
  },
  description: 'Accounts Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200BalancesReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadBalance1Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadBalance1Schema)) },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadBalance1Schema)),
    },
  },
  description: 'Balances Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200BeneficiariesReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadBeneficiary5Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadBeneficiary5Schema)) },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadBeneficiary5Schema)),
    },
  },
  description: 'Beneficiaries Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200DirectDebitsReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadDirectDebit2Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadDirectDebit2Schema)) },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadDirectDebit2Schema)),
    },
  },
  description: 'Direct Debits Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200OffersReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadOffer1Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadOffer1Schema)) },
    'application/json; charset=utf-8': { schema: resolver(toStandardSchemaV1(OBReadOffer1Schema)) },
  },
  description: 'Offers Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200PartyReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadParty2Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadParty2Schema)) },
    'application/json; charset=utf-8': { schema: resolver(toStandardSchemaV1(OBReadParty2Schema)) },
  },
  description: 'Parties Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200ProductsReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadProduct2Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadProduct2Schema)) },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadProduct2Schema)),
    },
  },
  description: 'Products Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200ScheduledPaymentsReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadScheduledPayment3Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadScheduledPayment3Schema)) },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadScheduledPayment3Schema)),
    },
  },
  description: 'Scheduled Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200StandingOrdersReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadStandingOrder6Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadStandingOrder6Schema)) },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadStandingOrder6Schema)),
    },
  },
  description: 'Standing Orders Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200StatementsReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadStatement2Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadStatement2Schema)) },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadStatement2Schema)),
    },
  },
  description: 'Statements Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200TransactionsReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadTransaction6Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadTransaction6Schema)) },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadTransaction6Schema)),
    },
  },
  description: 'Transactions Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _201AccountAccessConsentsCreatedResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBReadConsentResponse1Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBReadConsentResponse1Schema)) },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBReadConsentResponse1Schema)),
    },
  },
  description: 'Account Access Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _204AccountAccessConsentsConsentIdDeletedResponse = {
  description: 'Account Access Consents Deleted',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _400ErrorResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)) },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)),
    },
  },
  description: 'Bad request',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _401ErrorResponse = {
  description: 'Unauthorized',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _403ErrorResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)) },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)),
    },
  },
  description: 'Forbidden',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _404ErrorResponse = {
  description: 'Not found',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _405ErrorResponse = {
  description: 'Method Not Allowed',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _406ErrorResponse = {
  description: 'Not Acceptable',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _415ErrorResponse = {
  description: 'Unsupported Media Type',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _429ErrorResponse = {
  description: 'Too Many Requests',
  headers: {
    'Retry-After': {
      description: 'Number in seconds to wait',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _500ErrorResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)) },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)),
    },
  },
  description: 'Internal Server Error',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
