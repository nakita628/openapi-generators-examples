import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AccountIdSchema = z
  .string()
  .min(1)
  .max(40)
  .meta({
    description:
      'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
  })
  .meta({ ref: 'AccountId' })

export type AccountId = z.infer<typeof AccountIdSchema>

export const ActiveOrHistoricCurrencyCode0Schema = z
  .string()
  .regex(/^[A-Z]{3,3}$/)
  .meta({
    description:
      'Identification of the currency in which the account is held. \nUsage: Currency should only be used in case one and the same account number covers several currencies\nand the initiating party needs to identify which currency needs to be used for settlement on the account.',
  })
  .meta({ ref: 'ActiveOrHistoricCurrencyCode_0' })

export type ActiveOrHistoricCurrencyCode0 = z.infer<typeof ActiveOrHistoricCurrencyCode0Schema>

export const ActiveOrHistoricCurrencyCode1Schema = z
  .string()
  .regex(/^[A-Z]{3,3}$/)
  .meta({
    description:
      'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
  })
  .meta({ ref: 'ActiveOrHistoricCurrencyCode_1' })

export type ActiveOrHistoricCurrencyCode1 = z.infer<typeof ActiveOrHistoricCurrencyCode1Schema>

export const AddressLineSchema = z
  .string()
  .min(1)
  .max(70)
  .meta({
    description:
      'Information that locates and identifies a specific address for a transaction entry, that is presented in free format text.',
  })
  .meta({ ref: 'AddressLine' })

export type AddressLine = z.infer<typeof AddressLineSchema>

export const BeneficiaryIdSchema = z
  .string()
  .min(1)
  .max(40)
  .meta({
    description:
      'A unique and immutable identifier used to identify the beneficiary resource. This identifier has no meaning to the account owner.',
  })
  .meta({ ref: 'BeneficiaryId' })

export type BeneficiaryId = z.infer<typeof BeneficiaryIdSchema>

export const BookingDateTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      "Date and time when a transaction entry is posted to an account on the account servicer's books.\nUsage: Booking date is the expected booking date, unless the status is booked, in which case it is the actual booking date.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
  })
  .meta({ ref: 'BookingDateTime' })

export type BookingDateTime = z.infer<typeof BookingDateTimeSchema>

export const BuildingNumberSchema = z
  .string()
  .min(1)
  .max(16)
  .meta({ description: 'Number that identifies the position of a building on a street.' })
  .meta({ ref: 'BuildingNumber' })

export type BuildingNumber = z.infer<typeof BuildingNumberSchema>

export const CountryCodeSchema = z
  .string()
  .regex(/^[A-Z]{2,2}$/)
  .meta({ description: 'Nation with its own government, occupying a particular territory.' })
  .meta({ ref: 'CountryCode' })

export type CountryCode = z.infer<typeof CountryCodeSchema>

export const CountrySubDivisionSchema = z
  .string()
  .min(1)
  .max(35)
  .meta({ description: 'Identifies a subdivision of a country eg, state, region, county.' })
  .meta({ ref: 'CountrySubDivision' })

export type CountrySubDivision = z.infer<typeof CountrySubDivisionSchema>

export const CreationDateTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  })
  .meta({ ref: 'CreationDateTime' })

export type CreationDateTime = z.infer<typeof CreationDateTimeSchema>

export const DateTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'Date and time associated with the date time type.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  })
  .meta({ ref: 'DateTime' })

export type DateTime = z.infer<typeof DateTimeSchema>

export const DebtorReferenceSchema = z
  .string()
  .min(1)
  .max(35)
  .meta({
    description:
      'A reference value provided by the PSU to the PISP while setting up the scheduled payment.',
  })
  .meta({ ref: 'DebtorReference' })

export type DebtorReference = z.infer<typeof DebtorReferenceSchema>

export const Description0Schema = z
  .string()
  .min(1)
  .max(35)
  .meta({ description: 'Specifies the description of the account type.' })
  .meta({ ref: 'Description_0' })

export type Description0 = z.infer<typeof Description0Schema>

export const Description1Schema = z
  .string()
  .min(1)
  .max(128)
  .meta({ description: 'Description that may be available for the statement fee.' })
  .meta({ ref: 'Description_1' })

export type Description1 = z.infer<typeof Description1Schema>

export const Description2Schema = z
  .string()
  .min(1)
  .max(128)
  .meta({ description: 'Description that may be available for the statement interest.' })
  .meta({ ref: 'Description_2' })

export type Description2 = z.infer<typeof Description2Schema>

export const Description3Schema = z
  .string()
  .min(1)
  .max(350)
  .meta({ description: 'Description to describe the purpose of the code' })
  .meta({ ref: 'Description_3' })

export type Description3 = z.infer<typeof Description3Schema>

export const DirectDebitIdSchema = z
  .string()
  .min(1)
  .max(40)
  .meta({
    description:
      'A unique and immutable identifier used to identify the direct debit resource. This identifier has no meaning to the account owner.',
  })
  .meta({ ref: 'DirectDebitId' })

export type DirectDebitId = z.infer<typeof DirectDebitIdSchema>

export const EmailAddressSchema = z
  .string()
  .min(1)
  .max(256)
  .meta({ description: 'Address for electronic mail (e-mail).' })
  .meta({ ref: 'EmailAddress' })

export type EmailAddress = z.infer<typeof EmailAddressSchema>

export const EndDateTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'Date and time at which the statement period ends.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  })
  .meta({ ref: 'EndDateTime' })

export type EndDateTime = z.infer<typeof EndDateTimeSchema>

export const FileSchema = z.object({}).meta({ ref: 'File' })

export type File = z.infer<typeof FileSchema>

export const FinalPaymentDateTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  })
  .meta({ ref: 'FinalPaymentDateTime' })

export type FinalPaymentDateTime = z.infer<typeof FinalPaymentDateTimeSchema>

export const FirstPaymentDateTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  })
  .meta({ ref: 'FirstPaymentDateTime' })

export type FirstPaymentDateTime = z.infer<typeof FirstPaymentDateTimeSchema>

export const Frequency0Schema = z
  .string()
  .regex(
    /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
  )
  .meta({
    description:
      'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED)\nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
  })
  .meta({ ref: 'Frequency_0' })

export type Frequency0 = z.infer<typeof Frequency0Schema>

export const Frequency1Schema = z
  .string()
  .regex(
    /^(NotKnown)$|^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
  )
  .meta({
    description:
      'Individual Definitions:\nNotKnown - Not Known\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlDay - An interval specified in number of calendar days (02 to 31)\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-05 to -01, 01 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED)\nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December.\nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December.\nIndividual Patterns:\nNotKnown (ScheduleCode)\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlDay:NoOfDay (ScheduleCode + NoOfDay)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nNotKnown\nEvryDay\nEvryWorkgDay\nIntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1])\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(NotKnown)$|^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
  })
  .meta({ ref: 'Frequency_1' })

export type Frequency1 = z.infer<typeof Frequency1Schema>

export const FullLegalNameSchema = z
  .string()
  .min(1)
  .max(350)
  .meta({ description: 'Specifies a character string with a maximum length of 350 characters.' })
  .meta({ ref: 'FullLegalName' })

export type FullLegalName = z.infer<typeof FullLegalNameSchema>

export const ISODateTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  })
  .meta({ ref: 'ISODateTime' })

export type ISODateTime = z.infer<typeof ISODateTimeSchema>

export const Identification0Schema = z
  .string()
  .min(1)
  .max(256)
  .meta({
    description:
      'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
  })
  .meta({ ref: 'Identification_0' })

export type Identification0 = z.infer<typeof Identification0Schema>

export const Identification1Schema = z
  .string()
  .min(1)
  .max(35)
  .meta({ description: 'Unique and unambiguous identification of the servicing institution.' })
  .meta({ ref: 'Identification_1' })

export type Identification1 = z.infer<typeof Identification1Schema>

export const Identification2Schema = z
  .string()
  .min(1)
  .max(35)
  .meta({
    description:
      'Unique and unambiguous identification of a financial institution or a branch of a financial institution.',
  })
  .meta({ ref: 'Identification_2' })

export type Identification2 = z.infer<typeof Identification2Schema>

export const LastPaymentDateTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'The date on which the last (most recent) payment for a Standing Order schedule was made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  })
  .meta({ ref: 'LastPaymentDateTime' })

export type LastPaymentDateTime = z.infer<typeof LastPaymentDateTimeSchema>

export const LinksSchema = z
  .strictObject({
    First: z.url().exactOptional(),
    Last: z.url().exactOptional(),
    Next: z.url().exactOptional(),
    Prev: z.url().exactOptional(),
    Self: z.url(),
  })
  .meta({ description: 'Links relevant to the payload' })
  .meta({ ref: 'Links' })

export type Links = z.infer<typeof LinksSchema>

export const MandateIdentificationSchema = z
  .string()
  .min(1)
  .max(35)
  .meta({
    description:
      'Direct Debit reference. For AUDDIS service users provide Core Reference. For non AUDDIS service users provide Core reference if possible or last used reference.',
  })
  .meta({ ref: 'MandateIdentification' })

export type MandateIdentification = z.infer<typeof MandateIdentificationSchema>

export const MaturityDateSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'Maturity date of the account.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  })
  .meta({ ref: 'MaturityDate' })

export type MaturityDate = z.infer<typeof MaturityDateSchema>

export const MetaSchema = z
  .strictObject({
    FirstAvailableDateTime: ISODateTimeSchema.exactOptional(),
    LastAvailableDateTime: ISODateTimeSchema.exactOptional(),
    TotalPages: z.int32().exactOptional(),
  })
  .meta({ description: 'Meta Data relevant to the payload' })
  .meta({ ref: 'Meta' })

export type Meta = z.infer<typeof MetaSchema>

export const ModelSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'Model' })

export type Model = z.infer<typeof ModelSchema>

export const Name0Schema = z
  .string()
  .min(1)
  .max(350)
  .meta({
    description:
      "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
  })
  .meta({ ref: 'Name_0' })

export type Name0 = z.infer<typeof Name0Schema>

export const Name1Schema = z
  .string()
  .min(1)
  .max(140)
  .meta({
    description:
      'Name by which an agent is known and which is usually used to identify that agent.',
  })
  .meta({ ref: 'Name_1' })

export type Name1 = z.infer<typeof Name1Schema>

export const Name2Schema = z
  .string()
  .min(1)
  .max(70)
  .meta({ description: 'Name of Service User.' })
  .meta({ ref: 'Name_2' })

export type Name2 = z.infer<typeof Name2Schema>

export const Name3Schema = z
  .string()
  .min(1)
  .max(350)
  .meta({
    description: 'Name by which a party is known and which is usually used to identify that party.',
  })
  .meta({ ref: 'Name_3' })

export type Name3 = z.infer<typeof Name3Schema>

export const Name4Schema = z
  .string()
  .min(1)
  .max(70)
  .meta({ description: 'Long name associated with the code' })
  .meta({ ref: 'Name_4' })

export type Name4 = z.infer<typeof Name4Schema>

export const NextPaymentDateTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'The date on which the next payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  })
  .meta({ ref: 'NextPaymentDateTime' })

export type NextPaymentDateTime = z.infer<typeof NextPaymentDateTimeSchema>

export const NicknameSchema = z
  .string()
  .min(1)
  .max(70)
  .meta({
    description:
      'The nickname of the account, assigned by the account owner in order to provide an additional means of identification of the account.',
  })
  .meta({ ref: 'Nickname' })

export type Nickname = z.infer<typeof NicknameSchema>

export const NumberOfPaymentsSchema = z
  .string()
  .min(1)
  .max(35)
  .meta({
    description:
      'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
  })
  .meta({ ref: 'NumberOfPayments' })

export type NumberOfPayments = z.infer<typeof NumberOfPaymentsSchema>

export const Number0Schema = z
  .int()
  .meta({
    description:
      'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it�s part of a government scheme, or whether the rate may vary dependent on the applicant�s circumstances.',
  })
  .meta({ ref: 'Number_0' })

export type Number0 = z.infer<typeof Number0Schema>

export const Number1Schema = z
  .int()
  .meta({
    description:
      'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
  })
  .meta({ ref: 'Number_1' })

export type Number1 = z.infer<typeof Number1Schema>

export const OBExternalAccountIdentification4CodeSchema = z
  .string()
  .meta({
    description:
      'Name of the identification scheme, in a coded form as published in an external list.',
  })
  .meta({ ref: 'OBExternalAccountIdentification4Code' })

export type OBExternalAccountIdentification4Code = z.infer<
  typeof OBExternalAccountIdentification4CodeSchema
>

export const SecondaryIdentificationSchema = z
  .string()
  .min(1)
  .max(34)
  .meta({
    description:
      'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
  })
  .meta({ ref: 'SecondaryIdentification' })

export type SecondaryIdentification = z.infer<typeof SecondaryIdentificationSchema>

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
  .meta({ description: 'Specifies the sub type of account (product family group).' })
  .meta({ ref: 'OBExternalAccountSubType1Code' })

export type OBExternalAccountSubType1Code = z.infer<typeof OBExternalAccountSubType1CodeSchema>

export const OBExternalAccountType1CodeSchema = z
  .enum(['Business', 'Personal'])
  .meta({ description: 'Specifies the type of account (personal or business).' })
  .meta({ ref: 'OBExternalAccountType1Code' })

export type OBExternalAccountType1Code = z.infer<typeof OBExternalAccountType1CodeSchema>

export const OBExternalFinancialInstitutionIdentification4CodeSchema = z
  .string()
  .meta({
    description:
      'Name of the identification scheme, in a coded form as published in an external list.',
  })
  .meta({ ref: 'OBExternalFinancialInstitutionIdentification4Code' })

export type OBExternalFinancialInstitutionIdentification4Code = z.infer<
  typeof OBExternalFinancialInstitutionIdentification4CodeSchema
>

export const OBBranchAndFinancialInstitutionIdentification50Schema = z
  .object({
    Identification: Identification1Schema,
    SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema,
  })
  .meta({
    description:
      'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.',
  })
  .meta({ ref: 'OBBranchAndFinancialInstitutionIdentification5_0' })

export type OBBranchAndFinancialInstitutionIdentification50 = z.infer<
  typeof OBBranchAndFinancialInstitutionIdentification50Schema
>

export const OBAccountStatus1CodeSchema = z
  .enum(['Deleted', 'Disabled', 'Enabled', 'Pending', 'ProForma'])
  .meta({ description: 'Specifies the status of account resource in code form.' })
  .meta({ ref: 'OBAccountStatus1Code' })

export type OBAccountStatus1Code = z.infer<typeof OBAccountStatus1CodeSchema>

export const StatusUpdateDateTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  })
  .meta({ ref: 'StatusUpdateDateTime' })

export type StatusUpdateDateTime = z.infer<typeof StatusUpdateDateTimeSchema>

export const OBAccount4Schema = z
  .object({
    Account: z
      .array(
        z
          .object({
            Identification: Identification0Schema,
            Name: Name0Schema.exactOptional(),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
          })
          .meta({ description: 'Provides the details to identify an account.' }),
      )
      .exactOptional(),
    AccountId: AccountIdSchema,
    AccountSubType: OBExternalAccountSubType1CodeSchema,
    AccountType: OBExternalAccountType1CodeSchema,
    Currency: ActiveOrHistoricCurrencyCode0Schema,
    Description: Description0Schema.exactOptional(),
    Nickname: NicknameSchema.exactOptional(),
    Servicer: OBBranchAndFinancialInstitutionIdentification50Schema.exactOptional(),
    Status: OBAccountStatus1CodeSchema.exactOptional(),
    StatusUpdateDateTime: StatusUpdateDateTimeSchema.exactOptional(),
  })
  .meta({
    description:
      'Unambiguous identification of the account to which credit and debit entries are made.',
  })
  .meta({ ref: 'OBAccount4' })

export type OBAccount4 = z.infer<typeof OBAccount4Schema>

export const OBAccount4BasicSchema = z
  .object({
    AccountId: AccountIdSchema,
    AccountSubType: OBExternalAccountSubType1CodeSchema,
    AccountType: OBExternalAccountType1CodeSchema,
    Currency: ActiveOrHistoricCurrencyCode0Schema,
    Description: Description0Schema.exactOptional(),
    Nickname: NicknameSchema.exactOptional(),
    Status: OBAccountStatus1CodeSchema.exactOptional(),
    StatusUpdateDateTime: StatusUpdateDateTimeSchema.exactOptional(),
  })
  .meta({
    description:
      'Unambiguous identification of the account to which credit and debit entries are made.',
  })
  .meta({ ref: 'OBAccount4Basic' })

export type OBAccount4Basic = z.infer<typeof OBAccount4BasicSchema>

export const OBAccount4DetailSchema = z
  .object({
    Account: z.array(
      z
        .object({
          Identification: Identification0Schema,
          Name: Name0Schema.exactOptional(),
          SchemeName: OBExternalAccountIdentification4CodeSchema,
          SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
        })
        .meta({ description: 'Provides the details to identify an account.' }),
    ),
    AccountId: AccountIdSchema,
    AccountSubType: OBExternalAccountSubType1CodeSchema,
    AccountType: OBExternalAccountType1CodeSchema,
    Currency: ActiveOrHistoricCurrencyCode0Schema,
    Description: Description0Schema.exactOptional(),
    Nickname: NicknameSchema.exactOptional(),
    Servicer: OBBranchAndFinancialInstitutionIdentification50Schema.exactOptional(),
    Status: OBAccountStatus1CodeSchema.exactOptional(),
    StatusUpdateDateTime: StatusUpdateDateTimeSchema.exactOptional(),
  })
  .meta({
    description:
      'Unambiguous identification of the account to which credit and debit entries are made.',
  })
  .meta({ ref: 'OBAccount4Detail' })

export type OBAccount4Detail = z.infer<typeof OBAccount4DetailSchema>

export const OpeningDateSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'Date on which the account and related basic services are effectively operational for the account owner.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  })
  .meta({ ref: 'OpeningDate' })

export type OpeningDate = z.infer<typeof OpeningDateSchema>

export const OBExternalSwitchStatusCodeSchema = z
  .string()
  .meta({ description: 'Specifies the switch status for the account, in a coded form.' })
  .meta({ ref: 'OBExternalSwitchStatusCode' })

export type OBExternalSwitchStatusCode = z.infer<typeof OBExternalSwitchStatusCodeSchema>

export const OBAccount6Schema = z
  .strictObject({
    Account: z
      .array(
        z
          .object({
            Identification: Identification0Schema,
            Name: Name0Schema.exactOptional(),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
          })
          .meta({ description: 'Provides the details to identify an account.' }),
      )
      .exactOptional(),
    AccountId: AccountIdSchema,
    AccountSubType: OBExternalAccountSubType1CodeSchema.exactOptional(),
    AccountType: OBExternalAccountType1CodeSchema.exactOptional(),
    Currency: ActiveOrHistoricCurrencyCode0Schema.exactOptional(),
    Description: Description0Schema.exactOptional(),
    MaturityDate: MaturityDateSchema.exactOptional(),
    Nickname: NicknameSchema.exactOptional(),
    OpeningDate: OpeningDateSchema.exactOptional(),
    Servicer: OBBranchAndFinancialInstitutionIdentification50Schema.exactOptional(),
    Status: OBAccountStatus1CodeSchema.exactOptional(),
    StatusUpdateDateTime: StatusUpdateDateTimeSchema.exactOptional(),
    SwitchStatus: OBExternalSwitchStatusCodeSchema.exactOptional(),
  })
  .meta({
    description:
      'Unambiguous identification of the account to which credit and debit entries are made. The following fields are optional only for accounts that are switched:\n\n  * Data.Currency  \n  * Data.AccountType  \n  * Data.AccountSubType\n\nFor all other accounts, the fields must be populated by the ASPSP.',
  })
  .meta({ ref: 'OBAccount6' })

export type OBAccount6 = z.infer<typeof OBAccount6Schema>

export const OBAccount6BasicSchema = z
  .strictObject({
    AccountId: AccountIdSchema,
    AccountSubType: OBExternalAccountSubType1CodeSchema,
    AccountType: OBExternalAccountType1CodeSchema,
    Currency: ActiveOrHistoricCurrencyCode0Schema,
    Description: Description0Schema.exactOptional(),
    MaturityDate: MaturityDateSchema.exactOptional(),
    Nickname: NicknameSchema.exactOptional(),
    OpeningDate: OpeningDateSchema.exactOptional(),
    Status: OBAccountStatus1CodeSchema.exactOptional(),
    StatusUpdateDateTime: StatusUpdateDateTimeSchema.exactOptional(),
    SwitchStatus: OBExternalSwitchStatusCodeSchema.exactOptional(),
  })
  .meta({
    description:
      'Unambiguous identification of the account to which credit and debit entries are made.',
  })
  .meta({ ref: 'OBAccount6Basic' })

export type OBAccount6Basic = z.infer<typeof OBAccount6BasicSchema>

export const OBAccount6DetailSchema = z
  .strictObject({
    Account: z.array(
      z
        .object({
          Identification: Identification0Schema,
          Name: Name0Schema.exactOptional(),
          SchemeName: OBExternalAccountIdentification4CodeSchema,
          SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
        })
        .meta({ description: 'Provides the details to identify an account.' }),
    ),
    AccountId: AccountIdSchema,
    AccountSubType: OBExternalAccountSubType1CodeSchema,
    AccountType: OBExternalAccountType1CodeSchema,
    Currency: ActiveOrHistoricCurrencyCode0Schema,
    Description: Description0Schema.exactOptional(),
    MaturityDate: MaturityDateSchema.exactOptional(),
    Nickname: NicknameSchema.exactOptional(),
    OpeningDate: OpeningDateSchema.exactOptional(),
    Servicer: OBBranchAndFinancialInstitutionIdentification50Schema.exactOptional(),
    Status: OBAccountStatus1CodeSchema.exactOptional(),
    StatusUpdateDateTime: StatusUpdateDateTimeSchema.exactOptional(),
    SwitchStatus: OBExternalSwitchStatusCodeSchema.exactOptional(),
  })
  .meta({
    description:
      'Unambiguous identification of the account to which credit and debit entries are made.',
  })
  .meta({ ref: 'OBAccount6Detail' })

export type OBAccount6Detail = z.infer<typeof OBAccount6DetailSchema>

export const OBActiveCurrencyAndAmountSimpleTypeSchema = z
  .string()
  .regex(/^\d{1,13}$|^\d{1,13}\.\d{1,5}$/)
  .meta({
    description:
      'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
  })
  .meta({ ref: 'OBActiveCurrencyAndAmount_SimpleType' })

export type OBActiveCurrencyAndAmountSimpleType = z.infer<
  typeof OBActiveCurrencyAndAmountSimpleTypeSchema
>

export const OBActiveOrHistoricCurrencyAndAmount0Schema = z
  .object({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  })
  .meta({ description: 'The amount of the most recent direct debit collection.' })
  .meta({ ref: 'OBActiveOrHistoricCurrencyAndAmount_0' })

export type OBActiveOrHistoricCurrencyAndAmount0 = z.infer<
  typeof OBActiveOrHistoricCurrencyAndAmount0Schema
>

export const OBActiveOrHistoricCurrencyAndAmount1Schema = z
  .object({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  })
  .meta({
    description:
      'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
  })
  .meta({ ref: 'OBActiveOrHistoricCurrencyAndAmount_1' })

export type OBActiveOrHistoricCurrencyAndAmount1 = z.infer<
  typeof OBActiveOrHistoricCurrencyAndAmount1Schema
>

export const OBActiveOrHistoricCurrencyAndAmount10Schema = z
  .object({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  })
  .meta({ description: 'Transaction charges to be paid by the charge bearer.' })
  .meta({ ref: 'OBActiveOrHistoricCurrencyAndAmount_10' })

export type OBActiveOrHistoricCurrencyAndAmount10 = z.infer<
  typeof OBActiveOrHistoricCurrencyAndAmount10Schema
>

export const OBActiveOrHistoricCurrencyAndAmount11Schema = z
  .object({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  })
  .meta({ description: 'The amount of the last (most recent) Standing Order instruction.' })
  .meta({ ref: 'OBActiveOrHistoricCurrencyAndAmount_11' })

export type OBActiveOrHistoricCurrencyAndAmount11 = z.infer<
  typeof OBActiveOrHistoricCurrencyAndAmount11Schema
>

export const OBActiveOrHistoricCurrencyAndAmount2Schema = z
  .object({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  })
  .meta({ description: 'The amount of the first Standing Order' })
  .meta({ ref: 'OBActiveOrHistoricCurrencyAndAmount_2' })

export type OBActiveOrHistoricCurrencyAndAmount2 = z.infer<
  typeof OBActiveOrHistoricCurrencyAndAmount2Schema
>

export const OBActiveOrHistoricCurrencyAndAmount3Schema = z
  .object({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  })
  .meta({ description: 'The amount of the next Standing Order.' })
  .meta({ ref: 'OBActiveOrHistoricCurrencyAndAmount_3' })

export type OBActiveOrHistoricCurrencyAndAmount3 = z.infer<
  typeof OBActiveOrHistoricCurrencyAndAmount3Schema
>

export const OBActiveOrHistoricCurrencyAndAmount4Schema = z
  .object({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  })
  .meta({ description: 'The amount of the final Standing Order' })
  .meta({ ref: 'OBActiveOrHistoricCurrencyAndAmount_4' })

export type OBActiveOrHistoricCurrencyAndAmount4 = z.infer<
  typeof OBActiveOrHistoricCurrencyAndAmount4Schema
>

export const OBActiveOrHistoricCurrencyAndAmount5Schema = z
  .object({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  })
  .meta({ description: 'Amount of money associated with the statement benefit type.' })
  .meta({ ref: 'OBActiveOrHistoricCurrencyAndAmount_5' })

export type OBActiveOrHistoricCurrencyAndAmount5 = z.infer<
  typeof OBActiveOrHistoricCurrencyAndAmount5Schema
>

export const OBActiveOrHistoricCurrencyAndAmount6Schema = z
  .object({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  })
  .meta({ description: 'Amount of money associated with the statement fee type.' })
  .meta({ ref: 'OBActiveOrHistoricCurrencyAndAmount_6' })

export type OBActiveOrHistoricCurrencyAndAmount6 = z.infer<
  typeof OBActiveOrHistoricCurrencyAndAmount6Schema
>

export const OBActiveOrHistoricCurrencyAndAmount7Schema = z
  .object({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  })
  .meta({ description: 'Amount of money associated with the statement interest amount type.' })
  .meta({ ref: 'OBActiveOrHistoricCurrencyAndAmount_7' })

export type OBActiveOrHistoricCurrencyAndAmount7 = z.infer<
  typeof OBActiveOrHistoricCurrencyAndAmount7Schema
>

export const OBActiveOrHistoricCurrencyAndAmount8Schema = z
  .object({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  })
  .meta({ description: 'Amount of money associated with the amount type.' })
  .meta({ ref: 'OBActiveOrHistoricCurrencyAndAmount_8' })

export type OBActiveOrHistoricCurrencyAndAmount8 = z.infer<
  typeof OBActiveOrHistoricCurrencyAndAmount8Schema
>

export const OBActiveOrHistoricCurrencyAndAmount9Schema = z
  .object({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  })
  .meta({ description: 'Amount of money in the cash transaction entry.' })
  .meta({ ref: 'OBActiveOrHistoricCurrencyAndAmount_9' })

export type OBActiveOrHistoricCurrencyAndAmount9 = z.infer<
  typeof OBActiveOrHistoricCurrencyAndAmount9Schema
>

export const OBAddressTypeCodeSchema = z
  .enum([
    'Business',
    'Correspondence',
    'DeliveryTo',
    'MailTo',
    'POBox',
    'Postal',
    'Residential',
    'Statement',
  ])
  .meta({ description: 'Identifies the nature of the postal address.' })
  .meta({ ref: 'OBAddressTypeCode' })

export type OBAddressTypeCode = z.infer<typeof OBAddressTypeCodeSchema>

export const OBBCAData1Schema = z
  .strictObject({
    CreditInterest: z
      .strictObject({
        TierBandSet: z
          .array(
            z
              .object({
                CalculationMethod: z
                  .enum(['Compound', 'SimpleInterest'])
                  .meta({ description: 'Methods of calculating interest' })
                  .exactOptional(),
                Destination: z
                  .enum(['PayAway', 'SelfCredit'])
                  .meta({
                    description:
                      'Describes whether accrued interest is payable only to the BCA or to another bank account',
                  }),
                Notes: z
                  .array(z.string().min(1).max(2000).meta({ description: 'maxLength 2000 text' }))
                  .meta({
                    description:
                      'Optional additional notes to supplement the Tier Band Set details',
                  })
                  .exactOptional(),
                TierBand: z
                  .array(
                    z
                      .object({
                        AER: z
                          .string()
                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                          .meta({
                            description:
                              'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \n\nRead more: Annual Equivalent Rate (AER) http://www.investopedia.com/terms/a/aer.asp#ixzz4gfR7IO1A',
                          }),
                        ApplicationFrequency: z
                          .enum([
                            'Daily',
                            'HalfYearly',
                            'Monthly',
                            'Other',
                            'Quarterly',
                            'PerStatementDate',
                            'Weekly',
                            'Yearly',
                          ])
                          .meta({
                            description:
                              "How often is interest applied to the BCA for this tier/band i.e. how often the financial institution pays accumulated interest to the customer's BCA.",
                          }),
                        BankInterestRate: z
                          .string()
                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                          .meta({ description: 'Bank Interest for the BCA product' })
                          .exactOptional(),
                        BankInterestRateType: z
                          .enum(['Gross', 'Other'])
                          .meta({
                            description:
                              'Interest rate types, other than AER, which financial institutions may use to describe the annual interest rate payable to the BCA.',
                          })
                          .exactOptional(),
                        CalculationFrequency: z
                          .enum([
                            'Daily',
                            'HalfYearly',
                            'Monthly',
                            'Other',
                            'Quarterly',
                            'PerStatementDate',
                            'Weekly',
                            'Yearly',
                          ])
                          .meta({
                            description: 'How often is credit interest calculated for the account.',
                          })
                          .exactOptional(),
                        DepositInterestAppliedCoverage: z
                          .enum(['Banded', 'Tiered', 'Whole'])
                          .meta({ description: 'Amount on which Interest applied.' })
                          .exactOptional(),
                        FixedVariableInterestRateType: z
                          .enum(['Fixed', 'Variable'])
                          .meta({ description: 'Type of interest rate, Fixed or Variable' }),
                        Identification: z
                          .string()
                          .min(1)
                          .max(35)
                          .meta({
                            description:
                              'Unique and unambiguous identification of a  Tier Band for a BCA.',
                          })
                          .exactOptional(),
                        Notes: z
                          .array(
                            z
                              .string()
                              .min(1)
                              .max(2000)
                              .meta({ description: 'maxLength 2000 text' }),
                          )
                          .meta({
                            description:
                              'Optional additional notes to supplement the Tier Band details',
                          })
                          .exactOptional(),
                        OtherApplicationFrequency: z
                          .strictObject({
                            Code: z
                              .string()
                              .regex(/^\w{0,4}$/)
                              .min(0)
                              .max(4)
                              .meta({
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              })
                              .exactOptional(),
                            Description: z
                              .string()
                              .min(1)
                              .max(350)
                              .meta({
                                description: 'Description to describe the purpose of the code',
                              }),
                            Name: z
                              .string()
                              .min(1)
                              .max(70)
                              .meta({ description: 'Long name associated with the code' }),
                          })
                          .meta({
                            description:
                              'Other application frequencies that are not available in the standard code list',
                          })
                          .exactOptional(),
                        OtherBankInterestType: z
                          .strictObject({
                            Code: z
                              .string()
                              .regex(/^\w{0,4}$/)
                              .min(0)
                              .max(4)
                              .meta({
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              })
                              .exactOptional(),
                            Description: z
                              .string()
                              .min(1)
                              .max(350)
                              .meta({
                                description: 'Description to describe the purpose of the code',
                              }),
                            Name: z
                              .string()
                              .min(1)
                              .max(70)
                              .meta({ description: 'Long name associated with the code' }),
                          })
                          .meta({
                            description:
                              'Other interest rate types which are not available in the standard code list',
                          })
                          .exactOptional(),
                        OtherCalculationFrequency: z
                          .strictObject({
                            Code: z
                              .string()
                              .regex(/^\w{0,4}$/)
                              .min(0)
                              .max(4)
                              .meta({
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              })
                              .exactOptional(),
                            Description: z
                              .string()
                              .min(1)
                              .max(350)
                              .meta({
                                description: 'Description to describe the purpose of the code',
                              }),
                            Name: z
                              .string()
                              .min(1)
                              .max(70)
                              .meta({ description: 'Long name associated with the code' }),
                          })
                          .meta({
                            description:
                              'Other calculation frequency which is not available in the standard code set.',
                          })
                          .exactOptional(),
                        TierValueMaximum: z
                          .string()
                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .meta({
                            description:
                              'Maximum deposit value for which the credit interest tier applies.',
                          })
                          .exactOptional(),
                        TierValueMinimum: z
                          .string()
                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .meta({
                            description:
                              'Minimum deposit value for which the credit interest tier applies.',
                          }),
                      })
                      .meta({ description: 'Tier Band Details' }),
                  )
                  .min(1)
                  .meta({ description: 'Tier Band Details' }),
                TierBandMethod: z
                  .enum(['Banded', 'Tiered', 'Whole'])
                  .meta({
                    description:
                      'The methodology of how credit interest is paid/applied. It can be:-\n\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n\n3. Whole\nThe same interest rate is applied irrespective of the BCA balance',
                  }),
              })
              .meta({
                description:
                  'The group of tiers or bands for which credit interest can be applied.',
              }),
          )
          .min(1)
          .meta({
            description: 'The group of tiers or bands for which credit interest can be applied.',
          }),
      })
      .meta({
        description: 'Details about the interest that may be payable to the BCA account holders',
      })
      .exactOptional(),
    OtherFeesCharges: z
      .array(
        z
          .object({
            FeeChargeCap: z
              .array(
                z
                  .object({
                    CappingPeriod: z
                      .enum(['Day', 'Half Year', 'Month', 'Quarter', 'Week', 'Year'])
                      .meta({
                        description:
                          'Period e.g. day, week, month etc. for which the fee/charge is capped',
                      })
                      .exactOptional(),
                    FeeCapAmount: z
                      .string()
                      .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                      .meta({
                        description:
                          'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                      })
                      .exactOptional(),
                    FeeCapOccurrence: z
                      .float32()
                      .meta({
                        description:
                          'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                      })
                      .exactOptional(),
                    FeeType: z
                      .array(
                        z
                          .enum([
                            'Other',
                            'ServiceCAccountFee',
                            'ServiceCAccountFeeMonthly',
                            'ServiceCAccountFeeQuarterly',
                            'ServiceCFixedTariff',
                            'ServiceCBusiDepAccBreakage',
                            'ServiceCMinimumMonthlyFee',
                            'ServiceCOther',
                          ])
                          .meta({ description: 'Fee/charge type which is being capped' }),
                      )
                      .min(1)
                      .meta({ description: 'Fee/charge type which is being capped' }),
                    MinMaxType: z
                      .enum(['Minimum', 'Maximum'])
                      .meta({ description: 'Min Max type' }),
                    Notes: z
                      .array(
                        z.string().min(1).max(2000).meta({ description: 'maxLength 2000 text' }),
                      )
                      .meta({
                        description: 'Free text for adding  extra details for fee charge cap',
                      })
                      .exactOptional(),
                    OtherFeeType: z
                      .array(
                        z
                          .object({
                            Code: z
                              .string()
                              .regex(/^\w{0,4}$/)
                              .min(0)
                              .max(4)
                              .meta({
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              })
                              .exactOptional(),
                            Description: z
                              .string()
                              .min(1)
                              .max(350)
                              .meta({
                                description: 'Description to describe the purpose of the code',
                              }),
                            Name: z
                              .string()
                              .min(1)
                              .max(70)
                              .meta({ description: 'Long name associated with the code' }),
                          })
                          .meta({
                            description:
                              'Other fee type code which is not available in the standard code set',
                          }),
                      )
                      .meta({
                        description:
                          'Other fee type code which is not available in the standard code set',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                  }),
              )
              .meta({
                description:
                  'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
              })
              .exactOptional(),
            FeeChargeDetail: z
              .array(
                z
                  .object({
                    ApplicationFrequency: z
                      .enum([
                        'OnClosing',
                        'OnOpening',
                        'ChargingPeriod',
                        'Daily',
                        'PerItem',
                        'Monthly',
                        'OnAnniversary',
                        'Other',
                        'PerHundredPounds',
                        'PerHour',
                        'PerOccurrence',
                        'PerSheet',
                        'PerTransaction',
                        'PerTransactionAmount',
                        'PerTransactionPercentage',
                        'Quarterly',
                        'SixMonthly',
                        'StatementMonthly',
                        'Weekly',
                        'Yearly',
                      ])
                      .meta({
                        description: 'How frequently the fee/charge is applied to the account',
                      }),
                    CalculationFrequency: z
                      .enum([
                        'OnClosing',
                        'OnOpening',
                        'ChargingPeriod',
                        'Daily',
                        'PerItem',
                        'Monthly',
                        'OnAnniversary',
                        'Other',
                        'PerHundredPounds',
                        'PerHour',
                        'PerOccurrence',
                        'PerSheet',
                        'PerTransaction',
                        'PerTransactionAmount',
                        'PerTransactionPercentage',
                        'Quarterly',
                        'SixMonthly',
                        'StatementMonthly',
                        'Weekly',
                        'Yearly',
                      ])
                      .meta({ description: 'How frequently the fee/charge is calculated' })
                      .exactOptional(),
                    FeeAmount: z
                      .string()
                      .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                      .meta({
                        description:
                          'Fee Amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                      })
                      .exactOptional(),
                    FeeApplicableRange: z
                      .strictObject({
                        MaximumAmount: z
                          .string()
                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .meta({
                            description:
                              'Maximum Amount on which fee is applicable (where it is expressed as an amount)',
                          })
                          .exactOptional(),
                        MaximumRate: z
                          .string()
                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                          .meta({
                            description:
                              'Maximum rate on which fee/charge is applicable(where it is expressed as an rate)',
                          })
                          .exactOptional(),
                        MinimumAmount: z
                          .string()
                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .meta({
                            description:
                              'Minimum Amount on which fee/charge is applicable (where it is expressed as an amount)',
                          })
                          .exactOptional(),
                        MinimumRate: z
                          .string()
                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                          .meta({
                            description:
                              'Minimum rate on which fee/charge is applicable(where it is expressed as an rate)',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description: 'Range or amounts or rates for which the fee/charge applies',
                      })
                      .exactOptional(),
                    FeeCategory: z
                      .enum(['Other', 'Servicing'])
                      .meta({
                        description: 'Categorisation of fees and charges into standard categories.',
                      }),
                    FeeChargeCap: z
                      .array(
                        z
                          .object({
                            CappingPeriod: z
                              .enum(['Day', 'Half Year', 'Month', 'Quarter', 'Week', 'Year'])
                              .meta({
                                description:
                                  'Period e.g. day, week, month etc. for which the fee/charge is capped',
                              })
                              .exactOptional(),
                            FeeCapAmount: z
                              .string()
                              .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                              .meta({
                                description:
                                  'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                              })
                              .exactOptional(),
                            FeeCapOccurrence: z
                              .float32()
                              .meta({
                                description:
                                  'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                              })
                              .exactOptional(),
                            FeeType: z
                              .array(
                                z
                                  .enum([
                                    'Other',
                                    'ServiceCAccountFee',
                                    'ServiceCAccountFeeMonthly',
                                    'ServiceCAccountFeeQuarterly',
                                    'ServiceCFixedTariff',
                                    'ServiceCBusiDepAccBreakage',
                                    'ServiceCMinimumMonthlyFee',
                                    'ServiceCOther',
                                  ])
                                  .meta({ description: 'Fee/charge type which is being capped' }),
                              )
                              .min(1)
                              .meta({ description: 'Fee/charge type which is being capped' }),
                            MinMaxType: z
                              .enum(['Minimum', 'Maximum'])
                              .meta({ description: 'Min Max type' }),
                            Notes: z
                              .array(
                                z
                                  .string()
                                  .min(1)
                                  .max(2000)
                                  .meta({ description: 'maxLength 2000 text' }),
                              )
                              .meta({
                                description:
                                  'Free text for adding  extra details for fee charge cap',
                              })
                              .exactOptional(),
                            OtherFeeType: z
                              .array(
                                z
                                  .object({
                                    Code: z
                                      .string()
                                      .regex(/^\w{0,4}$/)
                                      .min(0)
                                      .max(4)
                                      .meta({
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      })
                                      .exactOptional(),
                                    Description: z
                                      .string()
                                      .min(1)
                                      .max(350)
                                      .meta({
                                        description:
                                          'Description to describe the purpose of the code',
                                      }),
                                    Name: z
                                      .string()
                                      .min(1)
                                      .max(70)
                                      .meta({ description: 'Long name associated with the code' }),
                                  })
                                  .meta({
                                    description:
                                      'Other fee type code which is not available in the standard code set',
                                  }),
                              )
                              .meta({
                                description:
                                  'Other fee type code which is not available in the standard code set',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                          }),
                      )
                      .meta({
                        description:
                          'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                      })
                      .exactOptional(),
                    FeeRate: z
                      .string()
                      .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                      .meta({
                        description:
                          'Rate charged for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                      })
                      .exactOptional(),
                    FeeRateType: z
                      .enum(['Gross', 'Other'])
                      .meta({
                        description:
                          'Rate type for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                      })
                      .exactOptional(),
                    FeeType: z
                      .enum([
                        'Other',
                        'ServiceCAccountFee',
                        'ServiceCAccountFeeMonthly',
                        'ServiceCAccountFeeQuarterly',
                        'ServiceCFixedTariff',
                        'ServiceCBusiDepAccBreakage',
                        'ServiceCMinimumMonthlyFee',
                        'ServiceCOther',
                      ])
                      .meta({ description: 'Fee/Charge Type' }),
                    NegotiableIndicator: z
                      .boolean()
                      .meta({
                        description:
                          'Fee/charge which is usually negotiable rather than a fixed amount',
                      })
                      .exactOptional(),
                    Notes: z
                      .array(
                        z.string().min(1).max(2000).meta({ description: 'maxLength 2000 text' }),
                      )
                      .meta({
                        description:
                          'Optional additional notes to supplement the fee/charge details.',
                      })
                      .exactOptional(),
                    OtherApplicationFrequency: z
                      .strictObject({
                        Code: z
                          .string()
                          .regex(/^\w{0,4}$/)
                          .min(0)
                          .max(4)
                          .meta({
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          })
                          .exactOptional(),
                        Description: z
                          .string()
                          .min(1)
                          .max(350)
                          .meta({ description: 'Description to describe the purpose of the code' }),
                        Name: z
                          .string()
                          .min(1)
                          .max(70)
                          .meta({ description: 'Long name associated with the code' }),
                      })
                      .meta({
                        description:
                          'Other application frequencies not covered in the standard code list',
                      })
                      .exactOptional(),
                    OtherCalculationFrequency: z
                      .strictObject({
                        Code: z
                          .string()
                          .regex(/^\w{0,4}$/)
                          .min(0)
                          .max(4)
                          .meta({
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          })
                          .exactOptional(),
                        Description: z
                          .string()
                          .min(1)
                          .max(350)
                          .meta({ description: 'Description to describe the purpose of the code' }),
                        Name: z
                          .string()
                          .min(1)
                          .max(70)
                          .meta({ description: 'Long name associated with the code' }),
                      })
                      .meta({
                        description:
                          'Other calculation frequency which is not available in standard code set.',
                      })
                      .exactOptional(),
                    OtherFeeCategoryType: z
                      .strictObject({
                        Code: z
                          .string()
                          .regex(/^\w{0,4}$/)
                          .min(0)
                          .max(4)
                          .meta({
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          })
                          .exactOptional(),
                        Description: z
                          .string()
                          .min(1)
                          .max(350)
                          .meta({ description: 'Description to describe the purpose of the code' }),
                        Name: z
                          .string()
                          .min(1)
                          .max(70)
                          .meta({ description: 'Long name associated with the code' }),
                      })
                      .exactOptional(),
                    OtherFeeRateType: z
                      .strictObject({
                        Code: z
                          .string()
                          .regex(/^\w{0,4}$/)
                          .min(0)
                          .max(4)
                          .meta({
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          })
                          .exactOptional(),
                        Description: z
                          .string()
                          .min(1)
                          .max(350)
                          .meta({ description: 'Description to describe the purpose of the code' }),
                        Name: z
                          .string()
                          .min(1)
                          .max(70)
                          .meta({ description: 'Long name associated with the code' }),
                      })
                      .meta({
                        description:
                          'Other fee rate type which is not available in the standard code set',
                      })
                      .exactOptional(),
                    OtherFeeType: z
                      .strictObject({
                        Code: z
                          .string()
                          .regex(/^\w{0,4}$/)
                          .min(0)
                          .max(4)
                          .meta({
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          })
                          .exactOptional(),
                        Description: z
                          .string()
                          .min(1)
                          .max(350)
                          .meta({ description: 'Description to describe the purpose of the code' }),
                        FeeCategory: z
                          .enum(['Other', 'Servicing'])
                          .meta({
                            description:
                              'Categorisation of fees and charges into standard categories.',
                          }),
                        Name: z
                          .string()
                          .min(1)
                          .max(70)
                          .meta({ description: 'Long name associated with the code' }),
                      })
                      .meta({
                        description:
                          'Other Fee/charge type which is not available in the standard code set',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Other fees/charges details' }),
              )
              .min(1)
              .meta({ description: 'Other fees/charges details' }),
            OtherTariffType: z
              .strictObject({
                Code: z
                  .string()
                  .regex(/^\w{0,4}$/)
                  .min(0)
                  .max(4)
                  .meta({
                    description:
                      'The four letter Mnemonic used within an XML file to identify a code',
                  })
                  .exactOptional(),
                Description: z
                  .string()
                  .min(1)
                  .max(350)
                  .meta({ description: 'Description to describe the purpose of the code' }),
                Name: z
                  .string()
                  .min(1)
                  .max(70)
                  .meta({ description: 'Long name associated with the code' }),
              })
              .meta({ description: 'Other tariff type which is not in the standard list.' })
              .exactOptional(),
            TariffName: z
              .string()
              .min(1)
              .max(350)
              .meta({ description: 'Name of the tariff' })
              .exactOptional(),
            TariffType: z
              .enum(['Electronic', 'Mixed', 'Other'])
              .meta({ description: 'TariffType which defines the fee and charges.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Contains details of fees and charges which are not associated with either Overdraft or features/benefits',
          }),
      )
      .meta({
        description:
          'Contains details of fees and charges which are not associated with either Overdraft or features/benefits',
      })
      .exactOptional(),
    Overdraft: z
      .strictObject({
        Notes: z
          .array(z.string().min(1).max(2000).meta({ description: 'maxLength 2000 text' }))
          .meta({ description: 'Associated Notes about the overdraft rates' })
          .exactOptional(),
        OverdraftTierBandSet: z
          .array(
            z
              .object({
                AuthorisedIndicator: z
                  .boolean()
                  .meta({
                    description: 'Indicates if the Overdraft is authorised (Y) or unauthorised (N)',
                  })
                  .exactOptional(),
                BufferAmount: z
                  .string()
                  .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                  .meta({
                    description:
                      'When a customer exceeds their credit limit, a financial institution will not charge the customer unauthorised overdraft charges if they do not exceed by more than the buffer amount. Note: Authorised overdraft charges may still apply.',
                  })
                  .exactOptional(),
                Identification: z
                  .string()
                  .min(1)
                  .max(35)
                  .meta({
                    description:
                      'Unique and unambiguous identification of a  Tier Band for a overdraft product.',
                  })
                  .exactOptional(),
                Notes: z
                  .array(z.string().min(1).max(2000).meta({ description: 'maxLength 2000 text' }))
                  .meta({
                    description:
                      'Optional additional notes to supplement the overdraft Tier Band Set details',
                  })
                  .exactOptional(),
                OverdraftFeesCharges: z
                  .array(
                    z
                      .object({
                        OverdraftFeeChargeCap: z
                          .array(
                            z
                              .object({
                                CappingPeriod: z
                                  .enum(['Day', 'Half Year', 'Month', 'Quarter', 'Week', 'Year'])
                                  .meta({
                                    description:
                                      'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                  })
                                  .exactOptional(),
                                FeeCapAmount: z
                                  .string()
                                  .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                  .meta({ description: 'Cap amount charged for a fee/charge' })
                                  .exactOptional(),
                                FeeCapOccurrence: z
                                  .float32()
                                  .meta({
                                    description:
                                      'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                  })
                                  .exactOptional(),
                                FeeType: z
                                  .array(
                                    z
                                      .enum([
                                        'ArrangedOverdraft',
                                        'AnnualReview',
                                        'EmergencyBorrowing',
                                        'BorrowingItem',
                                        'OverdraftRenewal',
                                        'OverdraftSetup',
                                        'Surcharge',
                                        'TempOverdraft',
                                        'UnauthorisedBorrowing',
                                        'UnauthorisedPaidTrans',
                                        'Other',
                                        'UnauthorisedUnpaidTrans',
                                      ])
                                      .meta({ description: 'Overdraft fee type' }),
                                  )
                                  .min(1)
                                  .meta({ description: 'Fee/charge type which is being capped' }),
                                MinMaxType: z
                                  .enum(['Minimum', 'Maximum'])
                                  .meta({ description: 'Min Max type' }),
                                Notes: z
                                  .array(
                                    z
                                      .string()
                                      .min(1)
                                      .max(2000)
                                      .meta({ description: 'maxLength 2000 text' }),
                                  )
                                  .meta({
                                    description: 'Notes related to Overdraft fee charge cap',
                                  })
                                  .exactOptional(),
                                OtherFeeType: z
                                  .array(
                                    z
                                      .object({
                                        Code: z
                                          .string()
                                          .regex(/^\w{0,4}$/)
                                          .min(0)
                                          .max(4)
                                          .meta({
                                            description:
                                              'The four letter Mnemonic used within an XML file to identify a code',
                                          })
                                          .exactOptional(),
                                        Description: z
                                          .string()
                                          .min(1)
                                          .max(350)
                                          .meta({
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                        Name: z
                                          .string()
                                          .min(1)
                                          .max(70)
                                          .meta({
                                            description: 'Long name associated with the code',
                                          }),
                                      })
                                      .meta({
                                        description:
                                          'Other fee type code which is not available in the standard code set',
                                      }),
                                  )
                                  .meta({
                                    description:
                                      'Other fee type code which is not available in the standard code set',
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                              }),
                          )
                          .meta({
                            description:
                              'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                          })
                          .exactOptional(),
                        OverdraftFeeChargeDetail: z
                          .array(
                            z
                              .object({
                                ApplicationFrequency: z
                                  .enum([
                                    'OnClosing',
                                    'OnOpening',
                                    'ChargingPeriod',
                                    'Daily',
                                    'PerItem',
                                    'Monthly',
                                    'OnAnniversary',
                                    'Other',
                                    'PerHundredPounds',
                                    'PerHour',
                                    'PerOccurrence',
                                    'PerSheet',
                                    'PerTransaction',
                                    'PerTransactionAmount',
                                    'PerTransactionPercentage',
                                    'Quarterly',
                                    'SixMonthly',
                                    'StatementMonthly',
                                    'Weekly',
                                    'Yearly',
                                  ])
                                  .meta({
                                    description:
                                      'Frequency at which the overdraft charge is applied to the account',
                                  }),
                                CalculationFrequency: z
                                  .enum([
                                    'OnClosing',
                                    'OnOpening',
                                    'ChargingPeriod',
                                    'Daily',
                                    'PerItem',
                                    'Monthly',
                                    'OnAnniversary',
                                    'Other',
                                    'PerHundredPounds',
                                    'PerHour',
                                    'PerOccurrence',
                                    'PerSheet',
                                    'PerTransaction',
                                    'PerTransactionAmount',
                                    'PerTransactionPercentage',
                                    'Quarterly',
                                    'SixMonthly',
                                    'StatementMonthly',
                                    'Weekly',
                                    'Yearly',
                                  ])
                                  .meta({
                                    description:
                                      'How often is the overdraft fee/charge calculated for the account.',
                                  })
                                  .exactOptional(),
                                FeeAmount: z
                                  .string()
                                  .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                  .meta({
                                    description:
                                      'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                                  })
                                  .exactOptional(),
                                FeeRate: z
                                  .string()
                                  .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                                  .meta({
                                    description:
                                      'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                  })
                                  .exactOptional(),
                                FeeRateType: z
                                  .enum(['Gross', 'Other'])
                                  .meta({
                                    description:
                                      'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                  })
                                  .exactOptional(),
                                FeeType: z
                                  .enum([
                                    'ArrangedOverdraft',
                                    'AnnualReview',
                                    'EmergencyBorrowing',
                                    'BorrowingItem',
                                    'OverdraftRenewal',
                                    'OverdraftSetup',
                                    'Surcharge',
                                    'TempOverdraft',
                                    'UnauthorisedBorrowing',
                                    'UnauthorisedPaidTrans',
                                    'Other',
                                    'UnauthorisedUnpaidTrans',
                                  ])
                                  .meta({ description: 'Overdraft fee type' }),
                                IncrementalBorrowingAmount: z
                                  .string()
                                  .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                  .meta({
                                    description:
                                      'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                                  })
                                  .exactOptional(),
                                NegotiableIndicator: z
                                  .boolean()
                                  .meta({
                                    description: 'Indicates whether fee and charges are negotiable',
                                  })
                                  .exactOptional(),
                                Notes: z
                                  .array(
                                    z
                                      .string()
                                      .min(1)
                                      .max(2000)
                                      .meta({ description: 'maxLength 2000 text' }),
                                  )
                                  .meta({
                                    description:
                                      'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                  })
                                  .exactOptional(),
                                OtherApplicationFrequency: z
                                  .strictObject({
                                    Code: z
                                      .string()
                                      .regex(/^\w{0,4}$/)
                                      .min(0)
                                      .max(4)
                                      .meta({
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      })
                                      .exactOptional(),
                                    Description: z
                                      .string()
                                      .min(1)
                                      .max(350)
                                      .meta({
                                        description:
                                          'Description to describe the purpose of the code',
                                      }),
                                    Name: z
                                      .string()
                                      .min(1)
                                      .max(70)
                                      .meta({ description: 'Long name associated with the code' }),
                                  })
                                  .meta({
                                    description:
                                      'Other application frequencies that are not available in the standard code list',
                                  })
                                  .exactOptional(),
                                OtherCalculationFrequency: z
                                  .strictObject({
                                    Code: z
                                      .string()
                                      .regex(/^\w{0,4}$/)
                                      .min(0)
                                      .max(4)
                                      .meta({
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      })
                                      .exactOptional(),
                                    Description: z
                                      .string()
                                      .min(1)
                                      .max(350)
                                      .meta({
                                        description:
                                          'Description to describe the purpose of the code',
                                      }),
                                    Name: z
                                      .string()
                                      .min(1)
                                      .max(70)
                                      .meta({ description: 'Long name associated with the code' }),
                                  })
                                  .meta({
                                    description:
                                      'Other calculation frequency which is not available in the standard code set.',
                                  })
                                  .exactOptional(),
                                OtherFeeRateType: z
                                  .strictObject({
                                    Code: z
                                      .string()
                                      .regex(/^\w{0,4}$/)
                                      .min(0)
                                      .max(4)
                                      .meta({
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      })
                                      .exactOptional(),
                                    Description: z
                                      .string()
                                      .min(1)
                                      .max(350)
                                      .meta({
                                        description:
                                          'Description to describe the purpose of the code',
                                      }),
                                    Name: z
                                      .string()
                                      .min(1)
                                      .max(70)
                                      .meta({ description: 'Long name associated with the code' }),
                                  })
                                  .meta({
                                    description:
                                      'Other fee rate type code which is not available in the standard code set',
                                  })
                                  .exactOptional(),
                                OtherFeeType: z
                                  .strictObject({
                                    Code: z
                                      .string()
                                      .regex(/^\w{0,4}$/)
                                      .min(0)
                                      .max(4)
                                      .meta({
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      })
                                      .exactOptional(),
                                    Description: z
                                      .string()
                                      .min(1)
                                      .max(350)
                                      .meta({
                                        description:
                                          'Description to describe the purpose of the code',
                                      }),
                                    Name: z
                                      .string()
                                      .min(1)
                                      .max(70)
                                      .meta({ description: 'Long name associated with the code' }),
                                  })
                                  .meta({
                                    description:
                                      'Other Fee type which is not available in the standard code set',
                                  })
                                  .exactOptional(),
                                OverdraftControlIndicator: z
                                  .boolean()
                                  .meta({
                                    description:
                                      "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                  })
                                  .exactOptional(),
                                OverdraftFeeChargeCap: z
                                  .array(
                                    z
                                      .object({
                                        CappingPeriod: z
                                          .enum([
                                            'Day',
                                            'Half Year',
                                            'Month',
                                            'Quarter',
                                            'Week',
                                            'Year',
                                          ])
                                          .meta({
                                            description:
                                              'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                          })
                                          .exactOptional(),
                                        FeeCapAmount: z
                                          .string()
                                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description: 'Cap amount charged for a fee/charge',
                                          })
                                          .exactOptional(),
                                        FeeCapOccurrence: z
                                          .float32()
                                          .meta({
                                            description:
                                              'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                          })
                                          .exactOptional(),
                                        FeeType: z
                                          .array(
                                            z
                                              .enum([
                                                'ArrangedOverdraft',
                                                'AnnualReview',
                                                'EmergencyBorrowing',
                                                'BorrowingItem',
                                                'OverdraftRenewal',
                                                'OverdraftSetup',
                                                'Surcharge',
                                                'TempOverdraft',
                                                'UnauthorisedBorrowing',
                                                'UnauthorisedPaidTrans',
                                                'Other',
                                                'UnauthorisedUnpaidTrans',
                                              ])
                                              .meta({ description: 'Overdraft fee type' }),
                                          )
                                          .min(1)
                                          .meta({
                                            description: 'Fee/charge type which is being capped',
                                          }),
                                        MinMaxType: z
                                          .enum(['Minimum', 'Maximum'])
                                          .meta({ description: 'Min Max type' }),
                                        Notes: z
                                          .array(
                                            z
                                              .string()
                                              .min(1)
                                              .max(2000)
                                              .meta({ description: 'maxLength 2000 text' }),
                                          )
                                          .meta({
                                            description:
                                              'Notes related to Overdraft fee charge cap',
                                          })
                                          .exactOptional(),
                                        OtherFeeType: z
                                          .array(
                                            z
                                              .object({
                                                Code: z
                                                  .string()
                                                  .regex(/^\w{0,4}$/)
                                                  .min(0)
                                                  .max(4)
                                                  .meta({
                                                    description:
                                                      'The four letter Mnemonic used within an XML file to identify a code',
                                                  })
                                                  .exactOptional(),
                                                Description: z
                                                  .string()
                                                  .min(1)
                                                  .max(350)
                                                  .meta({
                                                    description:
                                                      'Description to describe the purpose of the code',
                                                  }),
                                                Name: z
                                                  .string()
                                                  .min(1)
                                                  .max(70)
                                                  .meta({
                                                    description:
                                                      'Long name associated with the code',
                                                  }),
                                              })
                                              .meta({
                                                description:
                                                  'Other fee type code which is not available in the standard code set',
                                              }),
                                          )
                                          .meta({
                                            description:
                                              'Other fee type code which is not available in the standard code set',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                      }),
                                  )
                                  .meta({
                                    description:
                                      'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                  })
                                  .exactOptional(),
                              })
                              .meta({ description: 'Details about the fees/charges' }),
                          )
                          .min(1)
                          .meta({ description: 'Details about the fees/charges' }),
                      })
                      .meta({ description: 'Overdraft fees and charges details' }),
                  )
                  .meta({ description: 'Overdraft fees and charges details' })
                  .exactOptional(),
                OverdraftTierBand: z
                  .array(
                    z
                      .object({
                        AgreementLengthMax: z
                          .float32()
                          .meta({
                            description:
                              'Specifies the maximum length of a band for a fixed overdraft agreement',
                          })
                          .exactOptional(),
                        AgreementLengthMin: z
                          .float32()
                          .meta({
                            description:
                              'Specifies the minimum length of a band for a fixed overdraft agreement',
                          })
                          .exactOptional(),
                        AgreementPeriod: z
                          .enum(['Day', 'Half Year', 'Month', 'Quarter', 'Week', 'Year'])
                          .meta({
                            description:
                              'Specifies the period of a fixed length overdraft agreement',
                          })
                          .exactOptional(),
                        BankGuaranteedIndicator: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                          })
                          .exactOptional(),
                        EAR: z
                          .string()
                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                          .meta({
                            description:
                              'EAR means Effective Annual Rate and/or Equivalent Annual Rate (frequently\nused interchangeably), being the actual annual interest rate of an Overdraft.',
                          })
                          .exactOptional(),
                        Identification: z
                          .string()
                          .min(1)
                          .max(35)
                          .meta({
                            description:
                              'Unique and unambiguous identification of a  Tier Band for a overdraft.',
                          })
                          .exactOptional(),
                        Notes: z
                          .array(
                            z
                              .string()
                              .min(1)
                              .max(2000)
                              .meta({ description: 'maxLength 2000 text' }),
                          )
                          .meta({
                            description:
                              'Optional additional notes to supplement the Tier/band details',
                          })
                          .exactOptional(),
                        OverdraftFeesCharges: z
                          .array(
                            z
                              .object({
                                OverdraftFeeChargeCap: z
                                  .array(
                                    z
                                      .object({
                                        CappingPeriod: z
                                          .enum([
                                            'Day',
                                            'Half Year',
                                            'Month',
                                            'Quarter',
                                            'Week',
                                            'Year',
                                          ])
                                          .meta({
                                            description:
                                              'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                          })
                                          .exactOptional(),
                                        FeeCapAmount: z
                                          .string()
                                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description: 'Cap amount charged for a fee/charge',
                                          })
                                          .exactOptional(),
                                        FeeCapOccurrence: z
                                          .float32()
                                          .meta({
                                            description:
                                              'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                          })
                                          .exactOptional(),
                                        FeeType: z
                                          .array(
                                            z
                                              .enum([
                                                'ArrangedOverdraft',
                                                'AnnualReview',
                                                'EmergencyBorrowing',
                                                'BorrowingItem',
                                                'OverdraftRenewal',
                                                'OverdraftSetup',
                                                'Surcharge',
                                                'TempOverdraft',
                                                'UnauthorisedBorrowing',
                                                'UnauthorisedPaidTrans',
                                                'Other',
                                                'UnauthorisedUnpaidTrans',
                                              ])
                                              .meta({ description: 'Overdraft fee type' }),
                                          )
                                          .min(1)
                                          .meta({
                                            description: 'Fee/charge type which is being capped',
                                          }),
                                        MinMaxType: z
                                          .enum(['Minimum', 'Maximum'])
                                          .meta({ description: 'Min Max type' }),
                                        Notes: z
                                          .array(
                                            z
                                              .string()
                                              .min(1)
                                              .max(2000)
                                              .meta({ description: 'maxLength 2000 text' }),
                                          )
                                          .meta({
                                            description:
                                              'Notes related to Overdraft fee charge cap',
                                          })
                                          .exactOptional(),
                                        OtherFeeType: z
                                          .array(
                                            z
                                              .object({
                                                Code: z
                                                  .string()
                                                  .regex(/^\w{0,4}$/)
                                                  .min(0)
                                                  .max(4)
                                                  .meta({
                                                    description:
                                                      'The four letter Mnemonic used within an XML file to identify a code',
                                                  })
                                                  .exactOptional(),
                                                Description: z
                                                  .string()
                                                  .min(1)
                                                  .max(350)
                                                  .meta({
                                                    description:
                                                      'Description to describe the purpose of the code',
                                                  }),
                                                Name: z
                                                  .string()
                                                  .min(1)
                                                  .max(70)
                                                  .meta({
                                                    description:
                                                      'Long name associated with the code',
                                                  }),
                                              })
                                              .meta({
                                                description:
                                                  'Other fee type code which is not available in the standard code set',
                                              }),
                                          )
                                          .meta({
                                            description:
                                              'Other fee type code which is not available in the standard code set',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                      }),
                                  )
                                  .meta({
                                    description:
                                      'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                  })
                                  .exactOptional(),
                                OverdraftFeeChargeDetail: z
                                  .array(
                                    z
                                      .object({
                                        ApplicationFrequency: z
                                          .enum([
                                            'OnClosing',
                                            'OnOpening',
                                            'ChargingPeriod',
                                            'Daily',
                                            'PerItem',
                                            'Monthly',
                                            'OnAnniversary',
                                            'Other',
                                            'PerHundredPounds',
                                            'PerHour',
                                            'PerOccurrence',
                                            'PerSheet',
                                            'PerTransaction',
                                            'PerTransactionAmount',
                                            'PerTransactionPercentage',
                                            'Quarterly',
                                            'SixMonthly',
                                            'StatementMonthly',
                                            'Weekly',
                                            'Yearly',
                                          ])
                                          .meta({
                                            description:
                                              'Frequency at which the overdraft charge is applied to the account',
                                          }),
                                        CalculationFrequency: z
                                          .enum([
                                            'OnClosing',
                                            'OnOpening',
                                            'ChargingPeriod',
                                            'Daily',
                                            'PerItem',
                                            'Monthly',
                                            'OnAnniversary',
                                            'Other',
                                            'PerHundredPounds',
                                            'PerHour',
                                            'PerOccurrence',
                                            'PerSheet',
                                            'PerTransaction',
                                            'PerTransactionAmount',
                                            'PerTransactionPercentage',
                                            'Quarterly',
                                            'SixMonthly',
                                            'StatementMonthly',
                                            'Weekly',
                                            'Yearly',
                                          ])
                                          .meta({
                                            description:
                                              'How often is the overdraft fee/charge calculated for the account.',
                                          })
                                          .exactOptional(),
                                        FeeAmount: z
                                          .string()
                                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                                          })
                                          .exactOptional(),
                                        FeeRate: z
                                          .string()
                                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                          })
                                          .exactOptional(),
                                        FeeRateType: z
                                          .enum(['Gross', 'Other'])
                                          .meta({
                                            description:
                                              'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                          })
                                          .exactOptional(),
                                        FeeType: z
                                          .enum([
                                            'ArrangedOverdraft',
                                            'AnnualReview',
                                            'EmergencyBorrowing',
                                            'BorrowingItem',
                                            'OverdraftRenewal',
                                            'OverdraftSetup',
                                            'Surcharge',
                                            'TempOverdraft',
                                            'UnauthorisedBorrowing',
                                            'UnauthorisedPaidTrans',
                                            'Other',
                                            'UnauthorisedUnpaidTrans',
                                          ])
                                          .meta({ description: 'Overdraft fee type' }),
                                        IncrementalBorrowingAmount: z
                                          .string()
                                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                                          })
                                          .exactOptional(),
                                        NegotiableIndicator: z
                                          .boolean()
                                          .meta({
                                            description:
                                              'Indicates whether fee and charges are negotiable',
                                          })
                                          .exactOptional(),
                                        Notes: z
                                          .array(
                                            z
                                              .string()
                                              .min(1)
                                              .max(2000)
                                              .meta({ description: 'maxLength 2000 text' }),
                                          )
                                          .meta({
                                            description:
                                              'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                          })
                                          .exactOptional(),
                                        OtherApplicationFrequency: z
                                          .strictObject({
                                            Code: z
                                              .string()
                                              .regex(/^\w{0,4}$/)
                                              .min(0)
                                              .max(4)
                                              .meta({
                                                description:
                                                  'The four letter Mnemonic used within an XML file to identify a code',
                                              })
                                              .exactOptional(),
                                            Description: z
                                              .string()
                                              .min(1)
                                              .max(350)
                                              .meta({
                                                description:
                                                  'Description to describe the purpose of the code',
                                              }),
                                            Name: z
                                              .string()
                                              .min(1)
                                              .max(70)
                                              .meta({
                                                description: 'Long name associated with the code',
                                              }),
                                          })
                                          .meta({
                                            description:
                                              'Other application frequencies that are not available in the standard code list',
                                          })
                                          .exactOptional(),
                                        OtherCalculationFrequency: z
                                          .strictObject({
                                            Code: z
                                              .string()
                                              .regex(/^\w{0,4}$/)
                                              .min(0)
                                              .max(4)
                                              .meta({
                                                description:
                                                  'The four letter Mnemonic used within an XML file to identify a code',
                                              })
                                              .exactOptional(),
                                            Description: z
                                              .string()
                                              .min(1)
                                              .max(350)
                                              .meta({
                                                description:
                                                  'Description to describe the purpose of the code',
                                              }),
                                            Name: z
                                              .string()
                                              .min(1)
                                              .max(70)
                                              .meta({
                                                description: 'Long name associated with the code',
                                              }),
                                          })
                                          .meta({
                                            description:
                                              'Other calculation frequency which is not available in the standard code set.',
                                          })
                                          .exactOptional(),
                                        OtherFeeRateType: z
                                          .strictObject({
                                            Code: z
                                              .string()
                                              .regex(/^\w{0,4}$/)
                                              .min(0)
                                              .max(4)
                                              .meta({
                                                description:
                                                  'The four letter Mnemonic used within an XML file to identify a code',
                                              })
                                              .exactOptional(),
                                            Description: z
                                              .string()
                                              .min(1)
                                              .max(350)
                                              .meta({
                                                description:
                                                  'Description to describe the purpose of the code',
                                              }),
                                            Name: z
                                              .string()
                                              .min(1)
                                              .max(70)
                                              .meta({
                                                description: 'Long name associated with the code',
                                              }),
                                          })
                                          .meta({
                                            description:
                                              'Other fee rate type code which is not available in the standard code set',
                                          })
                                          .exactOptional(),
                                        OtherFeeType: z
                                          .strictObject({
                                            Code: z
                                              .string()
                                              .regex(/^\w{0,4}$/)
                                              .min(0)
                                              .max(4)
                                              .meta({
                                                description:
                                                  'The four letter Mnemonic used within an XML file to identify a code',
                                              })
                                              .exactOptional(),
                                            Description: z
                                              .string()
                                              .min(1)
                                              .max(350)
                                              .meta({
                                                description:
                                                  'Description to describe the purpose of the code',
                                              }),
                                            Name: z
                                              .string()
                                              .min(1)
                                              .max(70)
                                              .meta({
                                                description: 'Long name associated with the code',
                                              }),
                                          })
                                          .meta({
                                            description:
                                              'Other Fee type which is not available in the standard code set',
                                          })
                                          .exactOptional(),
                                        OverdraftControlIndicator: z
                                          .boolean()
                                          .meta({
                                            description:
                                              "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                          })
                                          .exactOptional(),
                                        OverdraftFeeChargeCap: z
                                          .array(
                                            z
                                              .object({
                                                CappingPeriod: z
                                                  .enum([
                                                    'Day',
                                                    'Half Year',
                                                    'Month',
                                                    'Quarter',
                                                    'Week',
                                                    'Year',
                                                  ])
                                                  .meta({
                                                    description:
                                                      'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                                  })
                                                  .exactOptional(),
                                                FeeCapAmount: z
                                                  .string()
                                                  .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                                  .meta({
                                                    description:
                                                      'Cap amount charged for a fee/charge',
                                                  })
                                                  .exactOptional(),
                                                FeeCapOccurrence: z
                                                  .float32()
                                                  .meta({
                                                    description:
                                                      'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                                  })
                                                  .exactOptional(),
                                                FeeType: z
                                                  .array(
                                                    z
                                                      .enum([
                                                        'ArrangedOverdraft',
                                                        'AnnualReview',
                                                        'EmergencyBorrowing',
                                                        'BorrowingItem',
                                                        'OverdraftRenewal',
                                                        'OverdraftSetup',
                                                        'Surcharge',
                                                        'TempOverdraft',
                                                        'UnauthorisedBorrowing',
                                                        'UnauthorisedPaidTrans',
                                                        'Other',
                                                        'UnauthorisedUnpaidTrans',
                                                      ])
                                                      .meta({ description: 'Overdraft fee type' }),
                                                  )
                                                  .min(1)
                                                  .meta({
                                                    description:
                                                      'Fee/charge type which is being capped',
                                                  }),
                                                MinMaxType: z
                                                  .enum(['Minimum', 'Maximum'])
                                                  .meta({ description: 'Min Max type' }),
                                                Notes: z
                                                  .array(
                                                    z
                                                      .string()
                                                      .min(1)
                                                      .max(2000)
                                                      .meta({ description: 'maxLength 2000 text' }),
                                                  )
                                                  .meta({
                                                    description:
                                                      'Notes related to Overdraft fee charge cap',
                                                  })
                                                  .exactOptional(),
                                                OtherFeeType: z
                                                  .array(
                                                    z
                                                      .object({
                                                        Code: z
                                                          .string()
                                                          .regex(/^\w{0,4}$/)
                                                          .min(0)
                                                          .max(4)
                                                          .meta({
                                                            description:
                                                              'The four letter Mnemonic used within an XML file to identify a code',
                                                          })
                                                          .exactOptional(),
                                                        Description: z
                                                          .string()
                                                          .min(1)
                                                          .max(350)
                                                          .meta({
                                                            description:
                                                              'Description to describe the purpose of the code',
                                                          }),
                                                        Name: z
                                                          .string()
                                                          .min(1)
                                                          .max(70)
                                                          .meta({
                                                            description:
                                                              'Long name associated with the code',
                                                          }),
                                                      })
                                                      .meta({
                                                        description:
                                                          'Other fee type code which is not available in the standard code set',
                                                      }),
                                                  )
                                                  .meta({
                                                    description:
                                                      'Other fee type code which is not available in the standard code set',
                                                  })
                                                  .exactOptional(),
                                              })
                                              .meta({
                                                description:
                                                  'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                              }),
                                          )
                                          .meta({
                                            description:
                                              'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({ description: 'Details about the fees/charges' }),
                                  )
                                  .min(1)
                                  .meta({ description: 'Details about the fees/charges' }),
                              })
                              .meta({ description: 'Overdraft fees and charges' }),
                          )
                          .meta({ description: 'Overdraft fees and charges' })
                          .exactOptional(),
                        OverdraftInterestChargingCoverage: z
                          .enum(['Banded', 'Tiered', 'Whole'])
                          .meta({
                            description:
                              'Refers to which interest rate is applied when interests are tiered. For example, if an overdraft balance is £2k and the interest tiers are:- 0-£500 0.1%, 500-1000 0.2%, 1000-10000 0.5%, then the applicable interest rate could either be 0.5% of the entire balance (since the account balance sits in the top interest tier) or (0.1%*500)+(0.2%*500)+(0.5%*1000). In the 1st situation, we say the interest is applied to the ‘Whole’ of the account balance,  and in the 2nd that it is ‘Tiered’.',
                          })
                          .exactOptional(),
                        RepresentativeAPR: z
                          .string()
                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                          .meta({
                            description:
                              'An annual percentage rate (APR) is the annual rate charged for borrowing or earned through an investment. APR is expressed as a percentage that represents the actual yearly cost of funds over the term of a loan. This includes any fees or additional costs associated with the transaction but does not take compounding into account.',
                          })
                          .exactOptional(),
                        TierValueMax: z
                          .string()
                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .meta({ description: 'Maximum value of Overdraft Tier/Band' })
                          .exactOptional(),
                        TierValueMin: z
                          .string()
                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .meta({ description: 'Minimum value of Overdraft Tier/Band' }),
                      })
                      .meta({
                        description: 'Provides overdraft details for a specific tier or band',
                      }),
                  )
                  .min(1)
                  .meta({ description: 'Provides overdraft details for a specific tier or band' }),
                OverdraftType: z
                  .enum(['Committed', 'OnDemand'])
                  .meta({
                    description:
                      "An overdraft can either be 'committed' which means that the facility cannot be withdrawn without reasonable notification before it's agreed end date, or 'on demand' which means that the financial institution can demand repayment at any point in time.",
                  })
                  .exactOptional(),
                TierBandMethod: z
                  .enum(['Banded', 'Tiered', 'Whole'])
                  .meta({
                    description:
                      "The methodology of how overdraft is charged. It can be:\n'Whole'  Where the same charge/rate is applied to the entirety of the overdraft balance (where charges are applicable). \n'Tiered' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount tiers defined by the lending financial organisation\n'Banded' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount bands defined by a government organisation.",
                  }),
              })
              .meta({ description: 'Tier band set details' }),
          )
          .min(1)
          .meta({ description: 'Tier band set details' }),
      })
      .meta({ description: 'Borrowing details' })
      .exactOptional(),
    ProductDetails: z
      .strictObject({
        FeeFreeLength: z
          .float32()
          .meta({ description: 'The length/duration of the fee free period' })
          .exactOptional(),
        FeeFreeLengthPeriod: z
          .enum(['Day', 'Half Year', 'Month', 'Quarter', 'Week', 'Year'])
          .meta({
            description: 'The unit of period (days, weeks, months etc.) of the promotional length',
          })
          .exactOptional(),
        Notes: z
          .array(z.string().min(1).max(2000).meta({ description: 'maxLength 2000 text' }))
          .meta({ description: 'Optional additional notes to supplement the Core product details' })
          .exactOptional(),
        Segment: z
          .array(
            z
              .enum([
                'ClientAccount',
                'Standard',
                'NonCommercialChaitiesClbSoc',
                'NonCommercialPublicAuthGovt',
                'Religious',
                'SectorSpecific',
                'Startup',
                'Switcher',
              ])
              .meta({
                description:
                  'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\n\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to BCA products, they are segmented in relation to different markets that they wish to focus on. ',
              }),
          )
          .meta({
            description:
              'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\n\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to BCA products, they are segmented in relation to different markets that they wish to focus on. ',
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'OBBCAData1' })

export type OBBCAData1 = z.infer<typeof OBBCAData1Schema>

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
  .meta({ description: 'Balance type, in a coded form.' })
  .meta({ ref: 'OBBalanceType1Code' })

export type OBBalanceType1Code = z.infer<typeof OBBalanceType1CodeSchema>

export const OBBankTransactionCodeStructure1Schema = z
  .object({
    Code: z.string().meta({ description: 'Specifies the family within a domain.' }),
    SubCode: z
      .string()
      .meta({ description: 'Specifies the sub-product family within a specific family.' }),
  })
  .meta({
    description:
      'Set of elements used to fully identify the type of underlying transaction resulting in an entry.',
  })
  .meta({ ref: 'OBBankTransactionCodeStructure1' })

export type OBBankTransactionCodeStructure1 = z.infer<typeof OBBankTransactionCodeStructure1Schema>

export const OBBeneficiaryType1CodeSchema = z
  .enum(['Trusted', 'Ordinary'])
  .meta({ description: 'Specifies the Beneficiary Type.' })
  .meta({ ref: 'OBBeneficiaryType1Code' })

export type OBBeneficiaryType1Code = z.infer<typeof OBBeneficiaryType1CodeSchema>

export const OBCashAccount50Schema = z
  .object({
    Identification: Identification0Schema,
    Name: Name0Schema.exactOptional(),
    SchemeName: OBExternalAccountIdentification4CodeSchema,
    SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
  })
  .meta({ description: 'Provides the details to identify the beneficiary account.' })
  .meta({ ref: 'OBCashAccount5_0' })

export type OBCashAccount50 = z.infer<typeof OBCashAccount50Schema>

export const PostCodeSchema = z
  .string()
  .min(1)
  .max(16)
  .meta({
    description:
      'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail.',
  })
  .meta({ ref: 'PostCode' })

export type PostCode = z.infer<typeof PostCodeSchema>

export const StreetNameSchema = z
  .string()
  .min(1)
  .max(70)
  .meta({ description: 'Name of a street or thoroughfare.' })
  .meta({ ref: 'StreetName' })

export type StreetName = z.infer<typeof StreetNameSchema>

export const TownNameSchema = z
  .string()
  .min(1)
  .max(35)
  .meta({
    description: 'Name of a built-up area, with defined boundaries, and a local government.',
  })
  .meta({ ref: 'TownName' })

export type TownName = z.infer<typeof TownNameSchema>

export const OBPostalAddress6Schema = z
  .object({
    AddressLine: z
      .array(
        z
          .string()
          .min(1)
          .max(70)
          .meta({
            description:
              'Information that locates and identifies a specific address, as defined by postal services, presented in free format text.',
          }),
      )
      .min(0)
      .max(7)
      .exactOptional(),
    AddressType: OBAddressTypeCodeSchema.exactOptional(),
    BuildingNumber: BuildingNumberSchema.exactOptional(),
    Country: z
      .string()
      .regex(/^[A-Z]{2,2}$/)
      .meta({ description: 'Nation with its own government.' })
      .exactOptional(),
    CountrySubDivision: z
      .string()
      .min(1)
      .max(35)
      .meta({ description: 'Identifies a subdivision of a country such as state, region, county.' })
      .exactOptional(),
    Department: z
      .string()
      .min(1)
      .max(70)
      .meta({ description: 'Identification of a division of a large organisation or building.' })
      .exactOptional(),
    PostCode: PostCodeSchema.exactOptional(),
    StreetName: StreetNameSchema.exactOptional(),
    SubDepartment: z
      .string()
      .min(1)
      .max(70)
      .meta({
        description: 'Identification of a sub-division of a large organisation or building.',
      })
      .exactOptional(),
    TownName: TownNameSchema.exactOptional(),
  })
  .meta({
    description:
      'Information that locates and identifies a specific address, as defined by postal services.',
  })
  .meta({ ref: 'OBPostalAddress6' })

export type OBPostalAddress6 = z.infer<typeof OBPostalAddress6Schema>

export const OBBranchAndFinancialInstitutionIdentification60Schema = z
  .object({
    Identification: Identification1Schema.exactOptional(),
    Name: Name1Schema.exactOptional(),
    PostalAddress: OBPostalAddress6Schema.exactOptional(),
    SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
  })
  .meta({
    description:
      'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
  })
  .meta({ ref: 'OBBranchAndFinancialInstitutionIdentification6_0' })

export type OBBranchAndFinancialInstitutionIdentification60 = z.infer<
  typeof OBBranchAndFinancialInstitutionIdentification60Schema
>

export const ReferenceSchema = z
  .string()
  .min(1)
  .max(35)
  .meta({
    description:
      "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
  })
  .meta({ ref: 'Reference' })

export type Reference = z.infer<typeof ReferenceSchema>

export const OBSupplementaryData1Schema = z
  .looseObject({})
  .meta({
    description:
      'Additional information that can not be captured in the structured fields and/or any other specific block.',
  })
  .meta({ ref: 'OBSupplementaryData1' })

export type OBSupplementaryData1 = z.infer<typeof OBSupplementaryData1Schema>

export const OBBeneficiary5Schema = z
  .strictObject({
    AccountId: AccountIdSchema.exactOptional(),
    BeneficiaryId: BeneficiaryIdSchema.exactOptional(),
    BeneficiaryType: OBBeneficiaryType1CodeSchema.exactOptional(),
    CreditorAccount: OBCashAccount50Schema.exactOptional(),
    CreditorAgent: OBBranchAndFinancialInstitutionIdentification60Schema.exactOptional(),
    Reference: ReferenceSchema.exactOptional(),
    SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
  })
  .meta({ ref: 'OBBeneficiary5' })

export type OBBeneficiary5 = z.infer<typeof OBBeneficiary5Schema>

export const OBBeneficiary5BasicSchema = z
  .strictObject({
    AccountId: AccountIdSchema.exactOptional(),
    BeneficiaryId: BeneficiaryIdSchema.exactOptional(),
    BeneficiaryType: OBBeneficiaryType1CodeSchema.exactOptional(),
    Reference: ReferenceSchema.exactOptional(),
    SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
  })
  .meta({ ref: 'OBBeneficiary5Basic' })

export type OBBeneficiary5Basic = z.infer<typeof OBBeneficiary5BasicSchema>

export const OBBeneficiary5DetailSchema = z
  .strictObject({
    AccountId: AccountIdSchema.exactOptional(),
    BeneficiaryId: BeneficiaryIdSchema.exactOptional(),
    BeneficiaryType: OBBeneficiaryType1CodeSchema.exactOptional(),
    CreditorAccount: OBCashAccount50Schema,
    CreditorAgent: OBBranchAndFinancialInstitutionIdentification60Schema.exactOptional(),
    Reference: ReferenceSchema.exactOptional(),
    SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
  })
  .meta({ ref: 'OBBeneficiary5Detail' })

export type OBBeneficiary5Detail = z.infer<typeof OBBeneficiary5DetailSchema>

export const OBBranchAndFinancialInstitutionIdentification51Schema = z
  .object({
    Identification: Identification1Schema,
    SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema,
  })
  .meta({
    description:
      'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
  })
  .meta({ ref: 'OBBranchAndFinancialInstitutionIdentification5_1' })

export type OBBranchAndFinancialInstitutionIdentification51 = z.infer<
  typeof OBBranchAndFinancialInstitutionIdentification51Schema
>

export const OBBranchAndFinancialInstitutionIdentification61Schema = z
  .object({
    Identification: Identification2Schema.exactOptional(),
    Name: Name1Schema.exactOptional(),
    PostalAddress: OBPostalAddress6Schema.exactOptional(),
    SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
  })
  .meta({ description: 'Financial institution servicing an account for the creditor.' })
  .meta({ ref: 'OBBranchAndFinancialInstitutionIdentification6_1' })

export type OBBranchAndFinancialInstitutionIdentification61 = z.infer<
  typeof OBBranchAndFinancialInstitutionIdentification61Schema
>

export const OBBranchAndFinancialInstitutionIdentification62Schema = z
  .object({
    Identification: Identification2Schema.exactOptional(),
    Name: Name1Schema.exactOptional(),
    PostalAddress: OBPostalAddress6Schema.exactOptional(),
    SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
  })
  .meta({ description: 'Financial institution servicing an account for the debtor.' })
  .meta({ ref: 'OBBranchAndFinancialInstitutionIdentification6_2' })

export type OBBranchAndFinancialInstitutionIdentification62 = z.infer<
  typeof OBBranchAndFinancialInstitutionIdentification62Schema
>

export const OBCashAccount51Schema = z
  .object({
    Identification: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Beneficiary account identification.' }),
    Name: Name0Schema.exactOptional(),
    SchemeName: OBExternalAccountIdentification4CodeSchema,
    SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
  })
  .meta({ description: 'Provides the details to identify the beneficiary account.' })
  .meta({ ref: 'OBCashAccount5_1' })

export type OBCashAccount51 = z.infer<typeof OBCashAccount51Schema>

export const OBCashAccount60Schema = z
  .object({
    Identification: Identification0Schema.exactOptional(),
    Name: Name0Schema.exactOptional(),
    SchemeName: OBExternalAccountIdentification4CodeSchema.exactOptional(),
    SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
  })
  .meta({
    description:
      'Unambiguous identification of the account of the creditor, in the case of a debit transaction.',
  })
  .meta({ ref: 'OBCashAccount6_0' })

export type OBCashAccount60 = z.infer<typeof OBCashAccount60Schema>

export const OBCashAccount61Schema = z
  .object({
    Identification: Identification0Schema.exactOptional(),
    Name: Name0Schema.exactOptional(),
    SchemeName: OBExternalAccountIdentification4CodeSchema.exactOptional(),
    SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
  })
  .meta({
    description:
      'Unambiguous identification of the account of the debtor, in the case of a crebit transaction.',
  })
  .meta({ ref: 'OBCashAccount6_1' })

export type OBCashAccount61 = z.infer<typeof OBCashAccount61Schema>

export const OBCreditDebitCode0Schema = z
  .enum(['Credit', 'Debit'])
  .meta({
    description:
      'Indicates whether the amount is a credit or a debit. \nUsage: A zero amount is considered to be a credit amount.',
  })
  .meta({ ref: 'OBCreditDebitCode_0' })

export type OBCreditDebitCode0 = z.infer<typeof OBCreditDebitCode0Schema>

export const OBCreditDebitCode1Schema = z
  .enum(['Credit', 'Debit'])
  .meta({ description: 'Indicates whether the transaction is a credit or a debit entry.' })
  .meta({ ref: 'OBCreditDebitCode_1' })

export type OBCreditDebitCode1 = z.infer<typeof OBCreditDebitCode1Schema>

export const OBCreditDebitCode2Schema = z
  .enum(['Credit', 'Debit'])
  .meta({
    description:
      'Indicates whether the balance is a credit or a debit balance. \nUsage: A zero balance is considered to be a credit balance.',
  })
  .meta({ ref: 'OBCreditDebitCode_2' })

export type OBCreditDebitCode2 = z.infer<typeof OBCreditDebitCode2Schema>

export const OBCurrencyExchange5Schema = z
  .object({
    ContractIdentification: z
      .string()
      .min(1)
      .max(35)
      .meta({
        description:
          'Unique identification to unambiguously identify the foreign exchange contract.',
      })
      .exactOptional(),
    ExchangeRate: z
      .number()
      .meta({
        description:
          'Factor used to convert an amount from one currency into another. This reflects the price at which one currency was bought with another currency.\nUsage: ExchangeRate expresses the ratio between UnitCurrency and QuotedCurrency (ExchangeRate = UnitCurrency/QuotedCurrency).',
      }),
    InstructedAmount: z
      .object({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCode1Schema,
      })
      .meta({
        description:
          'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.',
      })
      .exactOptional(),
    QuotationDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Date and time at which an exchange rate is quoted.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      })
      .exactOptional(),
    SourceCurrency: z
      .string()
      .regex(/^[A-Z]{3,3}$/)
      .meta({
        description: 'Currency from which an amount is to be converted in a currency conversion.',
      }),
    TargetCurrency: z
      .string()
      .regex(/^[A-Z]{3,3}$/)
      .meta({
        description: 'Currency into which an amount is to be converted in a currency conversion.',
      })
      .exactOptional(),
    UnitCurrency: z
      .string()
      .regex(/^[A-Z]{3,3}$/)
      .meta({
        description:
          'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Set of elements used to provide details on the currency exchange.' })
  .meta({ ref: 'OBCurrencyExchange5' })

export type OBCurrencyExchange5 = z.infer<typeof OBCurrencyExchange5Schema>

export const OBEntryStatus1CodeSchema = z
  .enum(['Booked', 'Pending'])
  .meta({ description: 'Status of a transaction entry on the books of the account servicer.' })
  .meta({ ref: 'OBEntryStatus1Code' })

export type OBEntryStatus1Code = z.infer<typeof OBEntryStatus1CodeSchema>

export const OBError1Schema = z
  .strictObject({
    ErrorCode: z
      .string()
      .meta({ description: 'Low level textual error code, e.g., UK.OBIE.Field.Missing' }),
    Message: z
      .string()
      .min(1)
      .max(500)
      .meta({
        description:
          "A description of the error that occurred. e.g., 'A mandatory field isn't supplied' or 'RequestedExecutionDateTime must be in future'\nOBIE doesn't standardise this field",
      }),
    Path: z
      .string()
      .min(1)
      .max(500)
      .meta({
        description:
          'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
      })
      .exactOptional(),
    Url: z
      .string()
      .meta({
        description:
          'URL to help remediate the problem, or provide more information, or to API Reference, or help etc',
      })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)
  .meta({ ref: 'OBError1' })

export type OBError1 = z.infer<typeof OBError1Schema>

export const OBErrorResponse1Schema = z
  .strictObject({
    Code: z
      .string()
      .min(1)
      .max(40)
      .meta({ description: 'High level textual error code, to help categorize the errors.' }),
    Errors: z.array(OBError1Schema).min(1),
    Id: z
      .string()
      .min(1)
      .max(40)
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
  .meta({ ref: 'OBErrorResponse1' })

export type OBErrorResponse1 = z.infer<typeof OBErrorResponse1Schema>

export const OBExternalAccountRole1CodeSchema = z
  .string()
  .meta({ description: 'A party’s role with respect to the related account.' })
  .meta({ ref: 'OBExternalAccountRole1Code' })

export type OBExternalAccountRole1Code = z.infer<typeof OBExternalAccountRole1CodeSchema>

export const OBExternalDirectDebitStatus1CodeSchema = z
  .enum(['Active', 'Inactive'])
  .meta({ description: 'Specifies the status of the direct debit in code form.' })
  .meta({ ref: 'OBExternalDirectDebitStatus1Code' })

export type OBExternalDirectDebitStatus1Code = z.infer<
  typeof OBExternalDirectDebitStatus1CodeSchema
>

export const OBExternalLegalStructureType1CodeSchema = z
  .string()
  .meta({ description: 'Legal standing of the party.' })
  .meta({ ref: 'OBExternalLegalStructureType1Code' })

export type OBExternalLegalStructureType1Code = z.infer<
  typeof OBExternalLegalStructureType1CodeSchema
>

export const OBExternalPartyType1CodeSchema = z
  .enum(['Delegate', 'Joint', 'Sole'])
  .meta({ description: 'Party type, in a coded form.' })
  .meta({ ref: 'OBExternalPartyType1Code' })

export type OBExternalPartyType1Code = z.infer<typeof OBExternalPartyType1CodeSchema>

export const OBExternalScheduleType1CodeSchema = z
  .enum(['Arrival', 'Execution'])
  .meta({ description: 'Specifies the scheduled payment date type requested' })
  .meta({ ref: 'OBExternalScheduleType1Code' })

export type OBExternalScheduleType1Code = z.infer<typeof OBExternalScheduleType1CodeSchema>

export const OBExternalStandingOrderStatus1CodeSchema = z
  .enum(['Active', 'Inactive'])
  .meta({ description: 'Specifies the status of the standing order in code form.' })
  .meta({ ref: 'OBExternalStandingOrderStatus1Code' })

export type OBExternalStandingOrderStatus1Code = z.infer<
  typeof OBExternalStandingOrderStatus1CodeSchema
>

export const OBExternalStatementAmountType1CodeSchema = z
  .string()
  .meta({ description: 'Amount type, in a coded form.' })
  .meta({ ref: 'OBExternalStatementAmountType1Code' })

export type OBExternalStatementAmountType1Code = z.infer<
  typeof OBExternalStatementAmountType1CodeSchema
>

export const OBExternalStatementBenefitType1CodeSchema = z
  .string()
  .meta({ description: 'Benefit type, in a coded form.' })
  .meta({ ref: 'OBExternalStatementBenefitType1Code' })

export type OBExternalStatementBenefitType1Code = z.infer<
  typeof OBExternalStatementBenefitType1CodeSchema
>

export const OBExternalStatementDateTimeType1CodeSchema = z
  .string()
  .meta({ description: 'Date time type, in a coded form.' })
  .meta({ ref: 'OBExternalStatementDateTimeType1Code' })

export type OBExternalStatementDateTimeType1Code = z.infer<
  typeof OBExternalStatementDateTimeType1CodeSchema
>

export const OBExternalStatementFeeFrequency1CodeSchema = z
  .string()
  .meta({ description: 'How frequently the fee is applied to the Account.' })
  .meta({ ref: 'OBExternalStatementFeeFrequency1Code' })

export type OBExternalStatementFeeFrequency1Code = z.infer<
  typeof OBExternalStatementFeeFrequency1CodeSchema
>

export const OBExternalStatementFeeRateType1CodeSchema = z
  .string()
  .meta({ description: 'Description that may be available for the statement fee rate type.' })
  .meta({ ref: 'OBExternalStatementFeeRateType1Code' })

export type OBExternalStatementFeeRateType1Code = z.infer<
  typeof OBExternalStatementFeeRateType1CodeSchema
>

export const OBExternalStatementFeeType1CodeSchema = z
  .string()
  .meta({ description: 'Fee type, in a coded form.' })
  .meta({ ref: 'OBExternalStatementFeeType1Code' })

export type OBExternalStatementFeeType1Code = z.infer<typeof OBExternalStatementFeeType1CodeSchema>

export const OBExternalStatementInterestFrequency1CodeSchema = z
  .string()
  .meta({ description: 'Specifies the statement fee type requested' })
  .meta({ ref: 'OBExternalStatementInterestFrequency1Code' })

export type OBExternalStatementInterestFrequency1Code = z.infer<
  typeof OBExternalStatementInterestFrequency1CodeSchema
>

export const OBExternalStatementInterestRateType1CodeSchema = z
  .string()
  .meta({ description: 'Description that may be available for the statement Interest rate type.' })
  .meta({ ref: 'OBExternalStatementInterestRateType1Code' })

export type OBExternalStatementInterestRateType1Code = z.infer<
  typeof OBExternalStatementInterestRateType1CodeSchema
>

export const OBExternalStatementInterestType1CodeSchema = z
  .string()
  .meta({ description: 'Interest amount type, in a coded form.' })
  .meta({ ref: 'OBExternalStatementInterestType1Code' })

export type OBExternalStatementInterestType1Code = z.infer<
  typeof OBExternalStatementInterestType1CodeSchema
>

export const OBExternalStatementRateType1CodeSchema = z
  .string()
  .meta({ description: 'Statement rate type, in a coded form.' })
  .meta({ ref: 'OBExternalStatementRateType1Code' })

export type OBExternalStatementRateType1Code = z.infer<
  typeof OBExternalStatementRateType1CodeSchema
>

export const OBExternalStatementType1CodeSchema = z
  .enum(['AccountClosure', 'AccountOpening', 'Annual', 'Interim', 'RegularPeriodic'])
  .meta({ description: 'Statement type, in a coded form.' })
  .meta({ ref: 'OBExternalStatementType1Code' })

export type OBExternalStatementType1Code = z.infer<typeof OBExternalStatementType1CodeSchema>

export const OBExternalStatementValueType1CodeSchema = z
  .string()
  .meta({ description: 'Statement value type, in a coded form.' })
  .meta({ ref: 'OBExternalStatementValueType1Code' })

export type OBExternalStatementValueType1Code = z.infer<
  typeof OBExternalStatementValueType1CodeSchema
>

export const OBMerchantDetails1Schema = z
  .object({
    MerchantCategoryCode: z
      .string()
      .min(3)
      .max(4)
      .meta({
        description:
          'Category code conform to ISO 18245, related to the type of services or goods the merchant provides for the transaction.',
      })
      .exactOptional(),
    MerchantName: z
      .string()
      .min(1)
      .max(350)
      .meta({ description: 'Name by which the merchant is known.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of the merchant involved in the transaction.' })
  .meta({ ref: 'OBMerchantDetails1' })

export type OBMerchantDetails1 = z.infer<typeof OBMerchantDetails1Schema>

export const OBPCAData1Schema = z
  .strictObject({
    CreditInterest: z
      .strictObject({
        TierBandSet: z
          .array(
            z
              .object({
                CalculationMethod: z
                  .enum(['Compound', 'SimpleInterest'])
                  .meta({ description: 'Methods of calculating interest' })
                  .exactOptional(),
                Destination: z
                  .enum(['PayAway', 'SelfCredit'])
                  .meta({
                    description:
                      'Describes whether accrued interest is payable only to the PCA or to another bank account',
                  })
                  .exactOptional(),
                Notes: z
                  .array(z.string().min(1).max(2000).meta({ description: 'maxLength 2000 text' }))
                  .meta({
                    description:
                      'Optional additional notes to supplement the Tier Band Set details',
                  })
                  .exactOptional(),
                TierBand: z
                  .array(
                    z
                      .object({
                        AER: z
                          .string()
                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                          .meta({
                            description:
                              'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \n\nRead more: Annual Equivalent Rate (AER) http://www.investopedia.com/terms/a/aer.asp#ixzz4gfR7IO1A',
                          }),
                        ApplicationFrequency: z
                          .enum([
                            'PerAcademicTerm',
                            'Daily',
                            'HalfYearly',
                            'Monthly',
                            'Other',
                            'Quarterly',
                            'PerStatementDate',
                            'Weekly',
                            'Yearly',
                          ])
                          .meta({
                            description:
                              "How often is interest applied to the PCA for this tier/band i.e. how often the financial institution pays accumulated interest to the customer's PCA.",
                          }),
                        BankInterestRate: z
                          .string()
                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                          .meta({ description: 'Bank Interest for the PCA product' })
                          .exactOptional(),
                        BankInterestRateType: z
                          .enum(['LinkedBaseRate', 'Gross', 'Net', 'Other'])
                          .meta({
                            description:
                              'Interest rate types, other than AER, which financial institutions may use to describe the annual interest rate payable to the PCA.',
                          })
                          .exactOptional(),
                        CalculationFrequency: z
                          .enum([
                            'PerAcademicTerm',
                            'Daily',
                            'HalfYearly',
                            'Monthly',
                            'Other',
                            'Quarterly',
                            'PerStatementDate',
                            'Weekly',
                            'Yearly',
                          ])
                          .meta({
                            description: 'How often is credit interest calculated for the account.',
                          })
                          .exactOptional(),
                        DepositInterestAppliedCoverage: z
                          .enum(['Tiered', 'Whole'])
                          .meta({ description: 'Amount on which Interest applied.' })
                          .exactOptional(),
                        FixedVariableInterestRateType: z
                          .enum(['Fixed', 'Variable'])
                          .meta({ description: 'Type of interest rate, Fixed or Variable' }),
                        Identification: z
                          .string()
                          .min(1)
                          .max(35)
                          .meta({
                            description:
                              'Unique and unambiguous identification of a  Tier Band for a PCA.',
                          })
                          .exactOptional(),
                        Notes: z
                          .array(
                            z
                              .string()
                              .min(1)
                              .max(2000)
                              .meta({ description: 'maxLength 2000 text' }),
                          )
                          .meta({
                            description:
                              'Optional additional notes to supplement the Tier Band details',
                          })
                          .exactOptional(),
                        OtherApplicationFrequency: z
                          .strictObject({
                            Code: z
                              .string()
                              .regex(/^\w{0,4}$/)
                              .min(0)
                              .max(4)
                              .meta({
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              })
                              .exactOptional(),
                            Description: z
                              .string()
                              .min(1)
                              .max(350)
                              .meta({
                                description: 'Description to describe the purpose of the code',
                              }),
                            Name: z
                              .string()
                              .min(1)
                              .max(70)
                              .meta({ description: 'Long name associated with the code' }),
                          })
                          .meta({
                            description:
                              'Other application frequencies that are not available in the standard code list',
                          })
                          .exactOptional(),
                        OtherBankInterestType: z
                          .strictObject({
                            Code: z
                              .string()
                              .regex(/^\w{0,4}$/)
                              .min(0)
                              .max(4)
                              .meta({
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              })
                              .exactOptional(),
                            Description: z
                              .string()
                              .min(1)
                              .max(350)
                              .meta({
                                description: 'Description to describe the purpose of the code',
                              }),
                            Name: z
                              .string()
                              .min(1)
                              .max(70)
                              .meta({ description: 'Long name associated with the code' }),
                          })
                          .meta({
                            description:
                              'Other interest rate types which are not available in the standard code list',
                          })
                          .exactOptional(),
                        OtherCalculationFrequency: z
                          .strictObject({
                            Code: z
                              .string()
                              .regex(/^\w{0,4}$/)
                              .min(0)
                              .max(4)
                              .meta({
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              })
                              .exactOptional(),
                            Description: z
                              .string()
                              .min(1)
                              .max(350)
                              .meta({
                                description: 'Description to describe the purpose of the code',
                              }),
                            Name: z
                              .string()
                              .min(1)
                              .max(70)
                              .meta({ description: 'Long name associated with the code' }),
                          })
                          .meta({
                            description:
                              'Other calculation frequency which is not available in the standard code set.',
                          })
                          .exactOptional(),
                        TierValueMaximum: z
                          .string()
                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .meta({
                            description:
                              'Maximum deposit value for which the credit interest tier applies.',
                          })
                          .exactOptional(),
                        TierValueMinimum: z
                          .string()
                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .meta({
                            description:
                              'Minimum deposit value for which the credit interest tier applies.',
                          }),
                      })
                      .meta({ description: 'Tier Band Details' }),
                  )
                  .min(1)
                  .meta({ description: 'Tier Band Details' }),
                TierBandMethod: z
                  .enum(['Tiered', 'Whole'])
                  .meta({
                    description:
                      'The methodology of how credit interest is charged. It can be:-\n\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n\n3. Whole\nThe same interest rate is applied irrespective of the PCA balance',
                  }),
              })
              .meta({
                description:
                  'The group of tiers or bands for which credit interest can be applied.',
              }),
          )
          .min(1)
          .meta({
            description: 'The group of tiers or bands for which credit interest can be applied.',
          }),
      })
      .meta({
        description: 'Details about the interest that may be payable to the PCA account holders',
      })
      .exactOptional(),
    OtherFeesCharges: z
      .strictObject({
        FeeChargeCap: z
          .array(
            z
              .object({
                CappingPeriod: z
                  .enum(['AcademicTerm', 'Day', 'Half Year', 'Month', 'Quarter', 'Week', 'Year'])
                  .meta({
                    description:
                      'Period e.g. day, week, month etc. for which the fee/charge is capped',
                  })
                  .exactOptional(),
                FeeCapAmount: z
                  .string()
                  .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                  .meta({
                    description:
                      'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                  })
                  .exactOptional(),
                FeeCapOccurrence: z
                  .float32()
                  .meta({
                    description:
                      'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                  })
                  .exactOptional(),
                FeeType: z
                  .array(
                    z
                      .enum([
                        'ServiceCAccountFee',
                        'ServiceCAccountFeeMonthly',
                        'ServiceCOther',
                        'Other',
                      ])
                      .meta({ description: 'Fee/charge type which is being capped' }),
                  )
                  .min(1)
                  .meta({ description: 'Fee/charge type which is being capped' }),
                MinMaxType: z
                  .enum(['Minimum', 'Maximum'])
                  .meta({
                    description:
                      'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                  }),
                Notes: z
                  .array(z.string().min(1).max(2000).meta({ description: 'maxLength 2000 text' }))
                  .meta({ description: 'Free text for adding  extra details for fee charge cap' })
                  .exactOptional(),
                OtherFeeType: z
                  .array(
                    z
                      .object({
                        Code: z
                          .string()
                          .regex(/^\w{0,4}$/)
                          .min(0)
                          .max(4)
                          .meta({
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          })
                          .exactOptional(),
                        Description: z
                          .string()
                          .min(1)
                          .max(350)
                          .meta({ description: 'Description to describe the purpose of the code' }),
                        Name: z
                          .string()
                          .min(1)
                          .max(70)
                          .meta({ description: 'Long name associated with the code' }),
                      })
                      .meta({
                        description:
                          'Other fee type code which is not available in the standard code set',
                      }),
                  )
                  .meta({
                    description:
                      'Other fee type code which is not available in the standard code set',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Details about any caps (maximum charges) that apply to a particular fee/charge',
              }),
          )
          .meta({
            description:
              'Details about any caps (maximum charges) that apply to a particular fee/charge',
          })
          .exactOptional(),
        FeeChargeDetail: z
          .array(
            z
              .object({
                ApplicationFrequency: z
                  .enum([
                    'AccountClosing',
                    'AccountOpening',
                    'AcademicTerm',
                    'ChargingPeriod',
                    'Daily',
                    'PerItem',
                    'Monthly',
                    'OnAccountAnniversary',
                    'Other',
                    'PerHour',
                    'PerOccurrence',
                    'PerSheet',
                    'PerTransaction',
                    'PerTransactionAmount',
                    'PerTransactionPercentage',
                    'Quarterly',
                    'SixMonthly',
                    'StatementMonthly',
                    'Weekly',
                    'Yearly',
                  ])
                  .meta({ description: 'How frequently the fee/charge is applied to the account' }),
                CalculationFrequency: z
                  .enum([
                    'AccountClosing',
                    'AccountOpening',
                    'AcademicTerm',
                    'ChargingPeriod',
                    'Daily',
                    'PerItem',
                    'Monthly',
                    'OnAccountAnniversary',
                    'Other',
                    'PerHour',
                    'PerOccurrence',
                    'PerSheet',
                    'PerTransaction',
                    'PerTransactionAmount',
                    'PerTransactionPercentage',
                    'Quarterly',
                    'SixMonthly',
                    'StatementMonthly',
                    'Weekly',
                    'Yearly',
                  ])
                  .meta({ description: 'How frequently the fee/charge is calculated' })
                  .exactOptional(),
                FeeAmount: z
                  .string()
                  .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                  .meta({
                    description:
                      'Fee Amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                  })
                  .exactOptional(),
                FeeApplicableRange: z
                  .strictObject({
                    MaximumAmount: z
                      .string()
                      .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                      .meta({
                        description:
                          'Maximum Amount on which fee is applicable (where it is expressed as an amount)',
                      })
                      .exactOptional(),
                    MaximumRate: z
                      .string()
                      .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                      .meta({
                        description:
                          'Maximum rate on which fee/charge is applicable(where it is expressed as an rate)',
                      })
                      .exactOptional(),
                    MinimumAmount: z
                      .string()
                      .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                      .meta({
                        description:
                          'Minimum Amount on which fee/charge is applicable (where it is expressed as an amount)',
                      })
                      .exactOptional(),
                    MinimumRate: z
                      .string()
                      .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                      .meta({
                        description:
                          'Minimum rate on which fee/charge is applicable(where it is expressed as an rate)',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Range or amounts or rates for which the fee/charge applies',
                  })
                  .exactOptional(),
                FeeCategory: z
                  .enum(['Other', 'Servicing'])
                  .meta({
                    description: 'Categorisation of fees and charges into standard categories.',
                  }),
                FeeChargeCap: z
                  .array(
                    z
                      .object({
                        CappingPeriod: z
                          .enum([
                            'AcademicTerm',
                            'Day',
                            'Half Year',
                            'Month',
                            'Quarter',
                            'Week',
                            'Year',
                          ])
                          .meta({
                            description:
                              'Period e.g. day, week, month etc. for which the fee/charge is capped',
                          })
                          .exactOptional(),
                        FeeCapAmount: z
                          .string()
                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .meta({
                            description:
                              'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                          })
                          .exactOptional(),
                        FeeCapOccurrence: z
                          .float32()
                          .meta({
                            description:
                              'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                          })
                          .exactOptional(),
                        FeeType: z
                          .array(
                            z
                              .enum([
                                'ServiceCAccountFee',
                                'ServiceCAccountFeeMonthly',
                                'ServiceCOther',
                                'Other',
                              ])
                              .meta({ description: 'Fee/charge type which is being capped' }),
                          )
                          .min(1)
                          .meta({ description: 'Fee/charge type which is being capped' }),
                        MinMaxType: z
                          .enum(['Minimum', 'Maximum'])
                          .meta({
                            description:
                              'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                          }),
                        Notes: z
                          .array(
                            z
                              .string()
                              .min(1)
                              .max(2000)
                              .meta({ description: 'maxLength 2000 text' }),
                          )
                          .meta({
                            description: 'Free text for adding  extra details for fee charge cap',
                          })
                          .exactOptional(),
                        OtherFeeType: z
                          .array(
                            z
                              .object({
                                Code: z
                                  .string()
                                  .regex(/^\w{0,4}$/)
                                  .min(0)
                                  .max(4)
                                  .meta({
                                    description:
                                      'The four letter Mnemonic used within an XML file to identify a code',
                                  })
                                  .exactOptional(),
                                Description: z
                                  .string()
                                  .min(1)
                                  .max(350)
                                  .meta({
                                    description: 'Description to describe the purpose of the code',
                                  }),
                                Name: z
                                  .string()
                                  .min(1)
                                  .max(70)
                                  .meta({ description: 'Long name associated with the code' }),
                              })
                              .meta({
                                description:
                                  'Other fee type code which is not available in the standard code set',
                              }),
                          )
                          .meta({
                            description:
                              'Other fee type code which is not available in the standard code set',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'Details about any caps (maximum charges) that apply to a particular fee/charge',
                      }),
                  )
                  .meta({
                    description:
                      'Details about any caps (maximum charges) that apply to a particular fee/charge',
                  })
                  .exactOptional(),
                FeeRate: z
                  .string()
                  .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                  .meta({
                    description:
                      'Rate charged for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                  })
                  .exactOptional(),
                FeeRateType: z
                  .enum(['LinkedBaseRate', 'Gross', 'Net', 'Other'])
                  .meta({
                    description:
                      'Rate type for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                  })
                  .exactOptional(),
                FeeType: z
                  .enum([
                    'ServiceCAccountFee',
                    'ServiceCAccountFeeMonthly',
                    'ServiceCOther',
                    'Other',
                  ])
                  .meta({ description: 'Fee/Charge Type' }),
                Notes: z
                  .array(z.string().min(1).max(2000).meta({ description: 'maxLength 2000 text' }))
                  .meta({
                    description: 'Optional additional notes to supplement the fee/charge details.',
                  })
                  .exactOptional(),
                OtherApplicationFrequency: z
                  .strictObject({
                    Code: z
                      .string()
                      .regex(/^\w{0,4}$/)
                      .min(0)
                      .max(4)
                      .meta({
                        description:
                          'The four letter Mnemonic used within an XML file to identify a code',
                      })
                      .exactOptional(),
                    Description: z
                      .string()
                      .min(1)
                      .max(350)
                      .meta({ description: 'Description to describe the purpose of the code' }),
                    Name: z
                      .string()
                      .min(1)
                      .max(70)
                      .meta({ description: 'Long name associated with the code' }),
                  })
                  .meta({
                    description:
                      'Other application frequencies not covered in the standard code list',
                  })
                  .exactOptional(),
                OtherCalculationFrequency: z
                  .strictObject({
                    Code: z
                      .string()
                      .regex(/^\w{0,4}$/)
                      .min(0)
                      .max(4)
                      .meta({
                        description:
                          'The four letter Mnemonic used within an XML file to identify a code',
                      })
                      .exactOptional(),
                    Description: z
                      .string()
                      .min(1)
                      .max(350)
                      .meta({ description: 'Description to describe the purpose of the code' }),
                    Name: z
                      .string()
                      .min(1)
                      .max(70)
                      .meta({ description: 'Long name associated with the code' }),
                  })
                  .meta({
                    description:
                      'Other calculation frequency which is not available in standard code set.',
                  })
                  .exactOptional(),
                OtherFeeCategoryType: z
                  .strictObject({
                    Code: z
                      .string()
                      .regex(/^\w{0,4}$/)
                      .min(0)
                      .max(4)
                      .meta({
                        description:
                          'The four letter Mnemonic used within an XML file to identify a code',
                      })
                      .exactOptional(),
                    Description: z
                      .string()
                      .min(1)
                      .max(350)
                      .meta({ description: 'Description to describe the purpose of the code' }),
                    Name: z
                      .string()
                      .min(1)
                      .max(70)
                      .meta({ description: 'Long name associated with the code' }),
                  })
                  .exactOptional(),
                OtherFeeRateType: z
                  .strictObject({
                    Code: z
                      .string()
                      .regex(/^\w{0,4}$/)
                      .min(0)
                      .max(4)
                      .meta({
                        description:
                          'The four letter Mnemonic used within an XML file to identify a code',
                      })
                      .exactOptional(),
                    Description: z
                      .string()
                      .min(1)
                      .max(350)
                      .meta({ description: 'Description to describe the purpose of the code' }),
                    Name: z
                      .string()
                      .min(1)
                      .max(70)
                      .meta({ description: 'Long name associated with the code' }),
                  })
                  .meta({
                    description:
                      'Other fee rate type which is not available in the standard code set',
                  })
                  .exactOptional(),
                OtherFeeType: z
                  .strictObject({
                    Code: z
                      .string()
                      .regex(/^\w{0,4}$/)
                      .min(0)
                      .max(4)
                      .meta({
                        description:
                          'The four letter Mnemonic used within an XML file to identify a code',
                      })
                      .exactOptional(),
                    Description: z
                      .string()
                      .min(1)
                      .max(350)
                      .meta({ description: 'Description to describe the purpose of the code' }),
                    FeeCategory: z
                      .enum(['Other', 'Servicing'])
                      .meta({
                        description: 'Categorisation of fees and charges into standard categories.',
                      }),
                    Name: z
                      .string()
                      .min(1)
                      .max(70)
                      .meta({ description: 'Long name associated with the code' }),
                  })
                  .meta({
                    description:
                      'Other Fee/charge type which is not available in the standard code set',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Other fees/charges details' }),
          )
          .min(1)
          .meta({ description: 'Other fees/charges details' }),
      })
      .meta({
        description:
          'Contains details of fees and charges which are not associated with either borrowing or features/benefits',
      })
      .exactOptional(),
    Overdraft: z
      .strictObject({
        Notes: z
          .array(z.string().min(1).max(2000).meta({ description: 'maxLength 2000 text' }))
          .meta({ description: 'Associated Notes about the overdraft rates' })
          .exactOptional(),
        OverdraftTierBandSet: z
          .array(
            z
              .object({
                AuthorisedIndicator: z
                  .boolean()
                  .meta({
                    description: 'Indicates if the Overdraft is authorised (Y) or unauthorised (N)',
                  })
                  .exactOptional(),
                BufferAmount: z
                  .string()
                  .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                  .meta({
                    description:
                      'When a customer exceeds their credit limit, a financial institution will not charge the customer unauthorised overdraft charges if they do not exceed by more than the buffer amount. Note: Authorised overdraft charges may still apply.',
                  })
                  .exactOptional(),
                Identification: z
                  .string()
                  .min(1)
                  .max(35)
                  .meta({
                    description:
                      'Unique and unambiguous identification of a  Tier Band for a overdraft product.',
                  })
                  .exactOptional(),
                Notes: z
                  .array(z.string().min(1).max(2000).meta({ description: 'maxLength 2000 text' }))
                  .meta({
                    description:
                      'Optional additional notes to supplement the overdraft Tier Band Set details',
                  })
                  .exactOptional(),
                OverdraftFeesCharges: z
                  .array(
                    z
                      .object({
                        OverdraftFeeChargeCap: z
                          .array(
                            z
                              .object({
                                CappingPeriod: z
                                  .enum([
                                    'AcademicTerm',
                                    'Day',
                                    'Half Year',
                                    'Month',
                                    'Quarter',
                                    'Week',
                                    'Year',
                                  ])
                                  .meta({
                                    description:
                                      'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                  })
                                  .exactOptional(),
                                FeeCapAmount: z
                                  .string()
                                  .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                  .meta({ description: 'Cap amount charged for a fee/charge' })
                                  .exactOptional(),
                                FeeCapOccurrence: z
                                  .float32()
                                  .meta({
                                    description:
                                      'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                  })
                                  .exactOptional(),
                                FeeType: z
                                  .array(
                                    z
                                      .enum([
                                        'ArrangedOverdraft',
                                        'EmergencyBorrowing',
                                        'BorrowingItem',
                                        'OverdraftRenewal',
                                        'AnnualReview',
                                        'OverdraftSetup',
                                        'Surcharge',
                                        'TempOverdraft',
                                        'UnauthorisedBorrowing',
                                        'UnauthorisedPaidTrans',
                                        'Other',
                                        'UnauthorisedUnpaidTrans',
                                      ])
                                      .meta({ description: 'Overdraft fee type' }),
                                  )
                                  .min(1)
                                  .meta({ description: 'Fee/charge type which is being capped' }),
                                MinMaxType: z
                                  .enum(['Minimum', 'Maximum'])
                                  .meta({
                                    description:
                                      'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                  }),
                                Notes: z
                                  .array(
                                    z
                                      .string()
                                      .min(1)
                                      .max(2000)
                                      .meta({ description: 'maxLength 2000 text' }),
                                  )
                                  .meta({
                                    description: 'Notes related to Overdraft fee charge cap',
                                  })
                                  .exactOptional(),
                                OtherFeeType: z
                                  .array(
                                    z
                                      .object({
                                        Code: z
                                          .string()
                                          .regex(/^\w{0,4}$/)
                                          .min(0)
                                          .max(4)
                                          .meta({
                                            description:
                                              'The four letter Mnemonic used within an XML file to identify a code',
                                          })
                                          .exactOptional(),
                                        Description: z
                                          .string()
                                          .min(1)
                                          .max(350)
                                          .meta({
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                        Name: z
                                          .string()
                                          .min(1)
                                          .max(70)
                                          .meta({
                                            description: 'Long name associated with the code',
                                          }),
                                      })
                                      .meta({
                                        description:
                                          'Other fee type code which is not available in the standard code set',
                                      }),
                                  )
                                  .meta({
                                    description:
                                      'Other fee type code which is not available in the standard code set',
                                  })
                                  .exactOptional(),
                                OverdraftControlIndicator: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'Specifies for the overdraft control feature/benefit',
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'Details about any caps (maximum charges) that apply to a particular fee/charge',
                              }),
                          )
                          .meta({
                            description:
                              'Details about any caps (maximum charges) that apply to a particular fee/charge',
                          })
                          .exactOptional(),
                        OverdraftFeeChargeDetail: z
                          .array(
                            z
                              .object({
                                ApplicationFrequency: z
                                  .enum([
                                    'AccountClosing',
                                    'AccountOpening',
                                    'AcademicTerm',
                                    'ChargingPeriod',
                                    'Daily',
                                    'PerItem',
                                    'Monthly',
                                    'OnAccountAnniversary',
                                    'Other',
                                    'PerHour',
                                    'PerOccurrence',
                                    'PerSheet',
                                    'PerTransaction',
                                    'PerTransactionAmount',
                                    'PerTransactionPercentage',
                                    'Quarterly',
                                    'SixMonthly',
                                    'StatementMonthly',
                                    'Weekly',
                                    'Yearly',
                                  ])
                                  .meta({
                                    description:
                                      'Frequency at which the overdraft charge is applied to the account',
                                  }),
                                CalculationFrequency: z
                                  .enum([
                                    'AccountClosing',
                                    'AccountOpening',
                                    'AcademicTerm',
                                    'ChargingPeriod',
                                    'Daily',
                                    'PerItem',
                                    'Monthly',
                                    'OnAccountAnniversary',
                                    'Other',
                                    'PerHour',
                                    'PerOccurrence',
                                    'PerSheet',
                                    'PerTransaction',
                                    'PerTransactionAmount',
                                    'PerTransactionPercentage',
                                    'Quarterly',
                                    'SixMonthly',
                                    'StatementMonthly',
                                    'Weekly',
                                    'Yearly',
                                  ])
                                  .meta({
                                    description:
                                      'How often is the overdraft fee/charge calculated for the account.',
                                  })
                                  .exactOptional(),
                                FeeAmount: z
                                  .string()
                                  .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                  .meta({
                                    description:
                                      'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                                  })
                                  .exactOptional(),
                                FeeRate: z
                                  .string()
                                  .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                                  .meta({
                                    description:
                                      'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                  })
                                  .exactOptional(),
                                FeeRateType: z
                                  .enum(['LinkedBaseRate', 'Gross', 'Net', 'Other'])
                                  .meta({
                                    description:
                                      'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                  })
                                  .exactOptional(),
                                FeeType: z
                                  .enum([
                                    'ArrangedOverdraft',
                                    'EmergencyBorrowing',
                                    'BorrowingItem',
                                    'OverdraftRenewal',
                                    'AnnualReview',
                                    'OverdraftSetup',
                                    'Surcharge',
                                    'TempOverdraft',
                                    'UnauthorisedBorrowing',
                                    'UnauthorisedPaidTrans',
                                    'Other',
                                    'UnauthorisedUnpaidTrans',
                                  ])
                                  .meta({ description: 'Overdraft fee type' }),
                                IncrementalBorrowingAmount: z
                                  .string()
                                  .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                  .meta({
                                    description:
                                      'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                                  })
                                  .exactOptional(),
                                Notes: z
                                  .array(
                                    z
                                      .string()
                                      .min(1)
                                      .max(2000)
                                      .meta({ description: 'maxLength 2000 text' }),
                                  )
                                  .meta({
                                    description:
                                      'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                  })
                                  .exactOptional(),
                                OtherApplicationFrequency: z
                                  .strictObject({
                                    Code: z
                                      .string()
                                      .regex(/^\w{0,4}$/)
                                      .min(0)
                                      .max(4)
                                      .meta({
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      })
                                      .exactOptional(),
                                    Description: z
                                      .string()
                                      .min(1)
                                      .max(350)
                                      .meta({
                                        description:
                                          'Description to describe the purpose of the code',
                                      }),
                                    Name: z
                                      .string()
                                      .min(1)
                                      .max(70)
                                      .meta({ description: 'Long name associated with the code' }),
                                  })
                                  .meta({
                                    description:
                                      'Other application frequencies that are not available in the standard code list',
                                  })
                                  .exactOptional(),
                                OtherCalculationFrequency: z
                                  .strictObject({
                                    Code: z
                                      .string()
                                      .regex(/^\w{0,4}$/)
                                      .min(0)
                                      .max(4)
                                      .meta({
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      })
                                      .exactOptional(),
                                    Description: z
                                      .string()
                                      .min(1)
                                      .max(350)
                                      .meta({
                                        description:
                                          'Description to describe the purpose of the code',
                                      }),
                                    Name: z
                                      .string()
                                      .min(1)
                                      .max(70)
                                      .meta({ description: 'Long name associated with the code' }),
                                  })
                                  .meta({
                                    description:
                                      'Other calculation frequency which is not available in the standard code set.',
                                  })
                                  .exactOptional(),
                                OtherFeeRateType: z
                                  .strictObject({
                                    Code: z
                                      .string()
                                      .regex(/^\w{0,4}$/)
                                      .min(0)
                                      .max(4)
                                      .meta({
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      })
                                      .exactOptional(),
                                    Description: z
                                      .string()
                                      .min(1)
                                      .max(350)
                                      .meta({
                                        description:
                                          'Description to describe the purpose of the code',
                                      }),
                                    Name: z
                                      .string()
                                      .min(1)
                                      .max(70)
                                      .meta({ description: 'Long name associated with the code' }),
                                  })
                                  .meta({
                                    description:
                                      'Other fee rate type code which is not available in the standard code set',
                                  })
                                  .exactOptional(),
                                OtherFeeType: z
                                  .strictObject({
                                    Code: z
                                      .string()
                                      .regex(/^\w{0,4}$/)
                                      .min(0)
                                      .max(4)
                                      .meta({
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      })
                                      .exactOptional(),
                                    Description: z
                                      .string()
                                      .min(1)
                                      .max(350)
                                      .meta({
                                        description:
                                          'Description to describe the purpose of the code',
                                      }),
                                    Name: z
                                      .string()
                                      .min(1)
                                      .max(70)
                                      .meta({ description: 'Long name associated with the code' }),
                                  })
                                  .meta({
                                    description:
                                      'Other Fee type which is not available in the standard code set',
                                  })
                                  .exactOptional(),
                                OverdraftControlIndicator: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'Specifies for the overdraft control feature/benefit',
                                  })
                                  .exactOptional(),
                                OverdraftFeeChargeCap: z
                                  .strictObject({
                                    CappingPeriod: z
                                      .enum([
                                        'AcademicTerm',
                                        'Day',
                                        'Half Year',
                                        'Month',
                                        'Quarter',
                                        'Week',
                                        'Year',
                                      ])
                                      .meta({
                                        description:
                                          'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                      })
                                      .exactOptional(),
                                    FeeCapAmount: z
                                      .string()
                                      .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                      .meta({ description: 'Cap amount charged for a fee/charge' })
                                      .exactOptional(),
                                    FeeCapOccurrence: z
                                      .float32()
                                      .meta({
                                        description:
                                          'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                      })
                                      .exactOptional(),
                                    FeeType: z
                                      .array(
                                        z
                                          .enum([
                                            'ArrangedOverdraft',
                                            'EmergencyBorrowing',
                                            'BorrowingItem',
                                            'OverdraftRenewal',
                                            'AnnualReview',
                                            'OverdraftSetup',
                                            'Surcharge',
                                            'TempOverdraft',
                                            'UnauthorisedBorrowing',
                                            'UnauthorisedPaidTrans',
                                            'Other',
                                            'UnauthorisedUnpaidTrans',
                                          ])
                                          .meta({ description: 'Overdraft fee type' }),
                                      )
                                      .min(1)
                                      .meta({
                                        description: 'Fee/charge type which is being capped',
                                      }),
                                    MinMaxType: z
                                      .enum(['Minimum', 'Maximum'])
                                      .meta({
                                        description:
                                          'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                      }),
                                    Notes: z
                                      .array(
                                        z
                                          .string()
                                          .min(1)
                                          .max(2000)
                                          .meta({ description: 'maxLength 2000 text' }),
                                      )
                                      .meta({
                                        description: 'Notes related to Overdraft fee charge cap',
                                      })
                                      .exactOptional(),
                                    OtherFeeType: z
                                      .array(
                                        z
                                          .object({
                                            Code: z
                                              .string()
                                              .regex(/^\w{0,4}$/)
                                              .min(0)
                                              .max(4)
                                              .meta({
                                                description:
                                                  'The four letter Mnemonic used within an XML file to identify a code',
                                              })
                                              .exactOptional(),
                                            Description: z
                                              .string()
                                              .min(1)
                                              .max(350)
                                              .meta({
                                                description:
                                                  'Description to describe the purpose of the code',
                                              }),
                                            Name: z
                                              .string()
                                              .min(1)
                                              .max(70)
                                              .meta({
                                                description: 'Long name associated with the code',
                                              }),
                                          })
                                          .meta({
                                            description:
                                              'Other fee type code which is not available in the standard code set',
                                          }),
                                      )
                                      .meta({
                                        description:
                                          'Other fee type code which is not available in the standard code set',
                                      })
                                      .exactOptional(),
                                    OverdraftControlIndicator: z
                                      .boolean()
                                      .meta({
                                        description:
                                          'Specifies for the overdraft control feature/benefit',
                                      })
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description:
                                      'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                  })
                                  .exactOptional(),
                              })
                              .meta({ description: 'Details about the fees/charges' }),
                          )
                          .min(1)
                          .meta({ description: 'Details about the fees/charges' }),
                      })
                      .meta({ description: 'Overdraft fees and charges details' }),
                  )
                  .meta({ description: 'Overdraft fees and charges details' })
                  .exactOptional(),
                OverdraftTierBand: z
                  .array(
                    z
                      .object({
                        BankGuaranteedIndicator: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates that a bank provides the overdraft limit up to TierValueMIn to all customers automatically',
                          })
                          .exactOptional(),
                        EAR: z
                          .string()
                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                          .meta({
                            description:
                              'EAR means Effective Annual Rate and/or Equivalent Annual Rate (frequently\nused interchangeably), being the actual annual interest rate of an Overdraft.',
                          })
                          .exactOptional(),
                        Identification: z
                          .string()
                          .min(1)
                          .max(35)
                          .meta({
                            description:
                              'Unique and unambiguous identification of a  Tier Band for a overdraft.',
                          })
                          .exactOptional(),
                        Notes: z
                          .array(
                            z
                              .string()
                              .min(1)
                              .max(2000)
                              .meta({ description: 'maxLength 2000 text' }),
                          )
                          .meta({
                            description:
                              'Optional additional notes to supplement the Tier/band details',
                          })
                          .exactOptional(),
                        OverdraftFeesCharges: z
                          .array(
                            z
                              .object({
                                OverdraftFeeChargeCap: z
                                  .array(
                                    z
                                      .object({
                                        CappingPeriod: z
                                          .enum([
                                            'AcademicTerm',
                                            'Day',
                                            'Half Year',
                                            'Month',
                                            'Quarter',
                                            'Week',
                                            'Year',
                                          ])
                                          .meta({
                                            description:
                                              'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                          })
                                          .exactOptional(),
                                        FeeCapAmount: z
                                          .string()
                                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description: 'Cap amount charged for a fee/charge',
                                          })
                                          .exactOptional(),
                                        FeeCapOccurrence: z
                                          .float32()
                                          .meta({
                                            description:
                                              'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                          })
                                          .exactOptional(),
                                        FeeType: z
                                          .array(
                                            z
                                              .enum([
                                                'ArrangedOverdraft',
                                                'EmergencyBorrowing',
                                                'BorrowingItem',
                                                'OverdraftRenewal',
                                                'AnnualReview',
                                                'OverdraftSetup',
                                                'Surcharge',
                                                'TempOverdraft',
                                                'UnauthorisedBorrowing',
                                                'UnauthorisedPaidTrans',
                                                'Other',
                                                'UnauthorisedUnpaidTrans',
                                              ])
                                              .meta({ description: 'Overdraft fee type' }),
                                          )
                                          .min(1)
                                          .meta({
                                            description: 'Fee/charge type which is being capped',
                                          }),
                                        MinMaxType: z
                                          .enum(['Minimum', 'Maximum'])
                                          .meta({
                                            description:
                                              'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                          }),
                                        Notes: z
                                          .array(
                                            z
                                              .string()
                                              .min(1)
                                              .max(2000)
                                              .meta({ description: 'maxLength 2000 text' }),
                                          )
                                          .meta({
                                            description:
                                              'Notes related to Overdraft fee charge cap',
                                          })
                                          .exactOptional(),
                                        OtherFeeType: z
                                          .array(
                                            z
                                              .object({
                                                Code: z
                                                  .string()
                                                  .regex(/^\w{0,4}$/)
                                                  .min(0)
                                                  .max(4)
                                                  .meta({
                                                    description:
                                                      'The four letter Mnemonic used within an XML file to identify a code',
                                                  })
                                                  .exactOptional(),
                                                Description: z
                                                  .string()
                                                  .min(1)
                                                  .max(350)
                                                  .meta({
                                                    description:
                                                      'Description to describe the purpose of the code',
                                                  }),
                                                Name: z
                                                  .string()
                                                  .min(1)
                                                  .max(70)
                                                  .meta({
                                                    description:
                                                      'Long name associated with the code',
                                                  }),
                                              })
                                              .meta({
                                                description:
                                                  'Other fee type code which is not available in the standard code set',
                                              }),
                                          )
                                          .meta({
                                            description:
                                              'Other fee type code which is not available in the standard code set',
                                          })
                                          .exactOptional(),
                                        OverdraftControlIndicator: z
                                          .boolean()
                                          .meta({
                                            description:
                                              'Specifies for the overdraft control feature/benefit',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                      }),
                                  )
                                  .meta({
                                    description:
                                      'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                  })
                                  .exactOptional(),
                                OverdraftFeeChargeDetail: z
                                  .array(
                                    z
                                      .object({
                                        ApplicationFrequency: z
                                          .enum([
                                            'AccountClosing',
                                            'AccountOpening',
                                            'AcademicTerm',
                                            'ChargingPeriod',
                                            'Daily',
                                            'PerItem',
                                            'Monthly',
                                            'OnAccountAnniversary',
                                            'Other',
                                            'PerHour',
                                            'PerOccurrence',
                                            'PerSheet',
                                            'PerTransaction',
                                            'PerTransactionAmount',
                                            'PerTransactionPercentage',
                                            'Quarterly',
                                            'SixMonthly',
                                            'StatementMonthly',
                                            'Weekly',
                                            'Yearly',
                                          ])
                                          .meta({
                                            description:
                                              'Frequency at which the overdraft charge is applied to the account',
                                          }),
                                        CalculationFrequency: z
                                          .enum([
                                            'AccountClosing',
                                            'AccountOpening',
                                            'AcademicTerm',
                                            'ChargingPeriod',
                                            'Daily',
                                            'PerItem',
                                            'Monthly',
                                            'OnAccountAnniversary',
                                            'Other',
                                            'PerHour',
                                            'PerOccurrence',
                                            'PerSheet',
                                            'PerTransaction',
                                            'PerTransactionAmount',
                                            'PerTransactionPercentage',
                                            'Quarterly',
                                            'SixMonthly',
                                            'StatementMonthly',
                                            'Weekly',
                                            'Yearly',
                                          ])
                                          .meta({
                                            description:
                                              'How often is the overdraft fee/charge calculated for the account.',
                                          })
                                          .exactOptional(),
                                        FeeAmount: z
                                          .string()
                                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                                          })
                                          .exactOptional(),
                                        FeeRate: z
                                          .string()
                                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                          })
                                          .exactOptional(),
                                        FeeRateType: z
                                          .enum(['LinkedBaseRate', 'Gross', 'Net', 'Other'])
                                          .meta({
                                            description:
                                              'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                          })
                                          .exactOptional(),
                                        FeeType: z
                                          .enum([
                                            'ArrangedOverdraft',
                                            'EmergencyBorrowing',
                                            'BorrowingItem',
                                            'OverdraftRenewal',
                                            'AnnualReview',
                                            'OverdraftSetup',
                                            'Surcharge',
                                            'TempOverdraft',
                                            'UnauthorisedBorrowing',
                                            'UnauthorisedPaidTrans',
                                            'Other',
                                            'UnauthorisedUnpaidTrans',
                                          ])
                                          .meta({ description: 'Overdraft fee type' }),
                                        IncrementalBorrowingAmount: z
                                          .string()
                                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                                          })
                                          .exactOptional(),
                                        Notes: z
                                          .array(
                                            z
                                              .string()
                                              .min(1)
                                              .max(2000)
                                              .meta({ description: 'maxLength 2000 text' }),
                                          )
                                          .meta({
                                            description:
                                              'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                          })
                                          .exactOptional(),
                                        OtherApplicationFrequency: z
                                          .strictObject({
                                            Code: z
                                              .string()
                                              .regex(/^\w{0,4}$/)
                                              .min(0)
                                              .max(4)
                                              .meta({
                                                description:
                                                  'The four letter Mnemonic used within an XML file to identify a code',
                                              })
                                              .exactOptional(),
                                            Description: z
                                              .string()
                                              .min(1)
                                              .max(350)
                                              .meta({
                                                description:
                                                  'Description to describe the purpose of the code',
                                              }),
                                            Name: z
                                              .string()
                                              .min(1)
                                              .max(70)
                                              .meta({
                                                description: 'Long name associated with the code',
                                              }),
                                          })
                                          .meta({
                                            description:
                                              'Other application frequencies that are not available in the standard code list',
                                          })
                                          .exactOptional(),
                                        OtherCalculationFrequency: z
                                          .strictObject({
                                            Code: z
                                              .string()
                                              .regex(/^\w{0,4}$/)
                                              .min(0)
                                              .max(4)
                                              .meta({
                                                description:
                                                  'The four letter Mnemonic used within an XML file to identify a code',
                                              })
                                              .exactOptional(),
                                            Description: z
                                              .string()
                                              .min(1)
                                              .max(350)
                                              .meta({
                                                description:
                                                  'Description to describe the purpose of the code',
                                              }),
                                            Name: z
                                              .string()
                                              .min(1)
                                              .max(70)
                                              .meta({
                                                description: 'Long name associated with the code',
                                              }),
                                          })
                                          .meta({
                                            description:
                                              'Other calculation frequency which is not available in the standard code set.',
                                          })
                                          .exactOptional(),
                                        OtherFeeRateType: z
                                          .strictObject({
                                            Code: z
                                              .string()
                                              .regex(/^\w{0,4}$/)
                                              .min(0)
                                              .max(4)
                                              .meta({
                                                description:
                                                  'The four letter Mnemonic used within an XML file to identify a code',
                                              })
                                              .exactOptional(),
                                            Description: z
                                              .string()
                                              .min(1)
                                              .max(350)
                                              .meta({
                                                description:
                                                  'Description to describe the purpose of the code',
                                              }),
                                            Name: z
                                              .string()
                                              .min(1)
                                              .max(70)
                                              .meta({
                                                description: 'Long name associated with the code',
                                              }),
                                          })
                                          .meta({
                                            description:
                                              'Other fee rate type code which is not available in the standard code set',
                                          })
                                          .exactOptional(),
                                        OtherFeeType: z
                                          .strictObject({
                                            Code: z
                                              .string()
                                              .regex(/^\w{0,4}$/)
                                              .min(0)
                                              .max(4)
                                              .meta({
                                                description:
                                                  'The four letter Mnemonic used within an XML file to identify a code',
                                              })
                                              .exactOptional(),
                                            Description: z
                                              .string()
                                              .min(1)
                                              .max(350)
                                              .meta({
                                                description:
                                                  'Description to describe the purpose of the code',
                                              }),
                                            Name: z
                                              .string()
                                              .min(1)
                                              .max(70)
                                              .meta({
                                                description: 'Long name associated with the code',
                                              }),
                                          })
                                          .meta({
                                            description:
                                              'Other Fee type which is not available in the standard code set',
                                          })
                                          .exactOptional(),
                                        OverdraftControlIndicator: z
                                          .boolean()
                                          .meta({
                                            description:
                                              'Specifies for the overdraft control feature/benefit',
                                          })
                                          .exactOptional(),
                                        OverdraftFeeChargeCap: z
                                          .strictObject({
                                            CappingPeriod: z
                                              .enum([
                                                'AcademicTerm',
                                                'Day',
                                                'Half Year',
                                                'Month',
                                                'Quarter',
                                                'Week',
                                                'Year',
                                              ])
                                              .meta({
                                                description:
                                                  'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                              })
                                              .exactOptional(),
                                            FeeCapAmount: z
                                              .string()
                                              .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                              .meta({
                                                description: 'Cap amount charged for a fee/charge',
                                              })
                                              .exactOptional(),
                                            FeeCapOccurrence: z
                                              .float32()
                                              .meta({
                                                description:
                                                  'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                              })
                                              .exactOptional(),
                                            FeeType: z
                                              .array(
                                                z
                                                  .enum([
                                                    'ArrangedOverdraft',
                                                    'EmergencyBorrowing',
                                                    'BorrowingItem',
                                                    'OverdraftRenewal',
                                                    'AnnualReview',
                                                    'OverdraftSetup',
                                                    'Surcharge',
                                                    'TempOverdraft',
                                                    'UnauthorisedBorrowing',
                                                    'UnauthorisedPaidTrans',
                                                    'Other',
                                                    'UnauthorisedUnpaidTrans',
                                                  ])
                                                  .meta({ description: 'Overdraft fee type' }),
                                              )
                                              .min(1)
                                              .meta({
                                                description:
                                                  'Fee/charge type which is being capped',
                                              }),
                                            MinMaxType: z
                                              .enum(['Minimum', 'Maximum'])
                                              .meta({
                                                description:
                                                  'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                              }),
                                            Notes: z
                                              .array(
                                                z
                                                  .string()
                                                  .min(1)
                                                  .max(2000)
                                                  .meta({ description: 'maxLength 2000 text' }),
                                              )
                                              .meta({
                                                description:
                                                  'Notes related to Overdraft fee charge cap',
                                              })
                                              .exactOptional(),
                                            OtherFeeType: z
                                              .array(
                                                z
                                                  .object({
                                                    Code: z
                                                      .string()
                                                      .regex(/^\w{0,4}$/)
                                                      .min(0)
                                                      .max(4)
                                                      .meta({
                                                        description:
                                                          'The four letter Mnemonic used within an XML file to identify a code',
                                                      })
                                                      .exactOptional(),
                                                    Description: z
                                                      .string()
                                                      .min(1)
                                                      .max(350)
                                                      .meta({
                                                        description:
                                                          'Description to describe the purpose of the code',
                                                      }),
                                                    Name: z
                                                      .string()
                                                      .min(1)
                                                      .max(70)
                                                      .meta({
                                                        description:
                                                          'Long name associated with the code',
                                                      }),
                                                  })
                                                  .meta({
                                                    description:
                                                      'Other fee type code which is not available in the standard code set',
                                                  }),
                                              )
                                              .meta({
                                                description:
                                                  'Other fee type code which is not available in the standard code set',
                                              })
                                              .exactOptional(),
                                            OverdraftControlIndicator: z
                                              .boolean()
                                              .meta({
                                                description:
                                                  'Specifies for the overdraft control feature/benefit',
                                              })
                                              .exactOptional(),
                                          })
                                          .meta({
                                            description:
                                              'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({ description: 'Details about the fees/charges' }),
                                  )
                                  .min(1)
                                  .meta({ description: 'Details about the fees/charges' }),
                              })
                              .meta({ description: 'Overdraft fees and charges' }),
                          )
                          .meta({ description: 'Overdraft fees and charges' })
                          .exactOptional(),
                        OverdraftInterestChargingCoverage: z
                          .enum(['Tiered', 'Whole'])
                          .meta({
                            description: 'Interest charged on whole amount or tiered/banded',
                          })
                          .exactOptional(),
                        RepresentativeAPR: z
                          .string()
                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                          .meta({
                            description:
                              'An annual percentage rate (APR) is the annual rate charged for borrowing or earned through an investment. APR is expressed as a percentage that represents the actual yearly cost of funds over the term of a loan. This includes any fees or additional costs associated with the transaction but does not take compounding into account.',
                          })
                          .exactOptional(),
                        TierValueMax: z
                          .string()
                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .meta({ description: 'Maximum value of Overdraft Tier/Band' })
                          .exactOptional(),
                        TierValueMin: z
                          .string()
                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .meta({ description: 'Minimum value of Overdraft Tier/Band' }),
                      })
                      .meta({
                        description: 'Provides overdraft details for a specific tier or band',
                      }),
                  )
                  .min(1)
                  .meta({ description: 'Provides overdraft details for a specific tier or band' }),
                OverdraftType: z
                  .enum(['Committed', 'OnDemand', 'Other'])
                  .meta({
                    description:
                      "An overdraft can either be 'committed' which means that the facility cannot be withdrawn without reasonable notification before it's agreed end date, or 'on demand' which means that the financial institution can demand repayment at any point in time.",
                  })
                  .exactOptional(),
                TierBandMethod: z
                  .enum(['Tiered', 'Whole', 'Banded'])
                  .meta({
                    description:
                      "The methodology of how overdraft is charged. It can be:\n'Whole'  Where the same charge/rate is applied to the entirety of the overdraft balance (where charges are applicable). \n'Tiered' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount tiers defined by the lending financial organisation\n'Banded' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount bands defined by a government organisation.",
                  }),
              })
              .meta({ description: 'Tier band set details' }),
          )
          .min(1)
          .meta({ description: 'Tier band set details' }),
      })
      .meta({ description: 'Details about Overdraft rates, fees & charges' })
      .exactOptional(),
    ProductDetails: z
      .strictObject({
        MonthlyMaximumCharge: z
          .string()
          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
          .meta({
            description:
              'The maximum relevant charges that could accrue as defined fully in Part 7 of the CMA order',
          })
          .exactOptional(),
        Notes: z
          .array(z.string().min(1).max(2000).meta({ description: 'maxLength 2000 text' }))
          .meta({ description: 'Optional additional notes to supplement the Core product details' })
          .exactOptional(),
        Segment: z
          .array(
            z
              .enum([
                'Basic',
                'BenefitAndReward',
                'CreditInterest',
                'Cashback',
                'General',
                'Graduate',
                'Other',
                'Overdraft',
                'Packaged',
                'Premium',
                'Reward',
                'Student',
                'YoungAdult',
                'Youth',
              ])
              .meta({
                description:
                  'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\n\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to PCA products, they are segmented in relation to different markets that they wish to focus on. ',
              }),
          )
          .meta({
            description:
              'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\n\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to PCA products, they are segmented in relation to different markets that they wish to focus on. ',
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'OBPCAData1' })

export type OBPCAData1 = z.infer<typeof OBPCAData1Schema>

export const PhoneNumber1Schema = z
  .string()
  .regex(/\+[0-9]{1,3}-[0-9()+\-]{1,30}/)
  .meta({
    description:
      'Collection of information that identifies a mobile phone number, as defined by telecom services.',
  })
  .meta({ ref: 'PhoneNumber_1' })

export type PhoneNumber1 = z.infer<typeof PhoneNumber1Schema>

export const PartyIdSchema = z
  .string()
  .min(1)
  .max(40)
  .meta({
    description:
      'A unique and immutable identifier used to identify the customer resource. This identifier has no meaning to the account owner.',
  })
  .meta({ ref: 'PartyId' })

export type PartyId = z.infer<typeof PartyIdSchema>

export const PartyNumberSchema = z
  .string()
  .min(1)
  .max(35)
  .meta({ description: 'Number assigned by an agent to identify its customer.' })
  .meta({ ref: 'PartyNumber' })

export type PartyNumber = z.infer<typeof PartyNumberSchema>

export const PhoneNumber0Schema = z
  .string()
  .regex(/\+[0-9]{1,3}-[0-9()+\-]{1,30}/)
  .meta({
    description:
      'Collection of information that identifies a phone number, as defined by telecom services.',
  })
  .meta({ ref: 'PhoneNumber_0' })

export type PhoneNumber0 = z.infer<typeof PhoneNumber0Schema>

export const OBPartyRelationships1Schema = z
  .object({
    Account: z
      .object({
        Id: z
          .string()
          .min(1)
          .max(40)
          .meta({
            description:
              'Unique identification as assigned by the ASPSP to uniquely identify the related resource.',
          }),
        Related: z.url().meta({ description: 'Absolute URI to the related resource.' }),
      })
      .meta({ description: 'Relationship to the Account resource.' })
      .exactOptional(),
  })
  .meta({ description: "The Party's relationships with other resources." })
  .meta({ ref: 'OBPartyRelationships1' })

export type OBPartyRelationships1 = z.infer<typeof OBPartyRelationships1Schema>

export const OBParty2Schema = z
  .strictObject({
    AccountRole: OBExternalAccountRole1CodeSchema.exactOptional(),
    Address: z
      .array(
        z
          .object({
            AddressLine: z
              .array(
                z
                  .string()
                  .min(1)
                  .max(70)
                  .meta({
                    description:
                      'Information that locates and identifies a specific address, as defined by postal services, that is presented in free format text.',
                  }),
              )
              .min(0)
              .max(5)
              .exactOptional(),
            AddressType: OBAddressTypeCodeSchema.exactOptional(),
            BuildingNumber: BuildingNumberSchema.exactOptional(),
            Country: CountryCodeSchema,
            CountrySubDivision: CountrySubDivisionSchema.exactOptional(),
            PostCode: PostCodeSchema.exactOptional(),
            StreetName: StreetNameSchema.exactOptional(),
            TownName: TownNameSchema.exactOptional(),
          })
          .meta({ description: 'Postal address of a party.' }),
      )
      .exactOptional(),
    BeneficialOwnership: z.boolean().exactOptional(),
    EmailAddress: EmailAddressSchema.exactOptional(),
    FullLegalName: FullLegalNameSchema.exactOptional(),
    LegalStructure: OBExternalLegalStructureType1CodeSchema.exactOptional(),
    Mobile: PhoneNumber1Schema.exactOptional(),
    Name: Name3Schema.exactOptional(),
    PartyId: PartyIdSchema,
    PartyNumber: PartyNumberSchema.exactOptional(),
    PartyType: OBExternalPartyType1CodeSchema.exactOptional(),
    Phone: PhoneNumber0Schema.exactOptional(),
    Relationships: OBPartyRelationships1Schema.exactOptional(),
  })
  .meta({ ref: 'OBParty2' })

export type OBParty2 = z.infer<typeof OBParty2Schema>

export const OBRate10Schema = z
  .number()
  .meta({
    description:
      'Rate charged for Statement Fee (where it is charged in terms of a rate rather than an amount)',
  })
  .meta({ ref: 'OBRate1_0' })

export type OBRate10 = z.infer<typeof OBRate10Schema>

export const OBRate11Schema = z
  .number()
  .meta({
    description:
      'field representing a percentage (e.g. 0.05 represents 5% and 0.9525 represents 95.25%). Note the number of decimal places may vary.',
  })
  .meta({ ref: 'OBRate1_1' })

export type OBRate11 = z.infer<typeof OBRate11Schema>

export const OBReadAccount6Schema = z
  .strictObject({
    Data: z.object({ Account: z.array(OBAccount6Schema).exactOptional() }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBReadAccount6' })

export type OBReadAccount6 = z.infer<typeof OBReadAccount6Schema>

export const OBReadBalance1Schema = z
  .strictObject({
    Data: z.object({
      Balance: z
        .array(
          z
            .object({
              AccountId: AccountIdSchema,
              Amount: z
                .object({
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCode1Schema,
                })
                .meta({ description: 'Amount of money of the cash balance.' }),
              CreditDebitIndicator: OBCreditDebitCode2Schema,
              CreditLine: z
                .array(
                  z
                    .object({
                      Amount: z
                        .object({
                          Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                          Currency: ActiveOrHistoricCurrencyCode1Schema,
                        })
                        .meta({ description: 'Amount of money of the credit line.' })
                        .exactOptional(),
                      Included: z
                        .boolean()
                        .meta({
                          description:
                            'Indicates whether or not the credit line is included in the balance of the account.\nUsage: If not present, credit line is not included in the balance amount of the account.',
                        }),
                      Type: z
                        .enum(['Available', 'Credit', 'Emergency', 'Pre-Agreed', 'Temporary'])
                        .meta({ description: 'Limit type, in a coded form.' })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'Set of elements used to provide details on the credit line.',
                    }),
                )
                .exactOptional(),
              DateTime: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'Indicates the date (and time) of the balance.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              Type: OBBalanceType1CodeSchema,
            })
            .meta({ description: 'Set of elements used to define the balance details.' }),
        )
        .min(1),
    }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBReadBalance1' })

export type OBReadBalance1 = z.infer<typeof OBReadBalance1Schema>

export const OBReadBeneficiary5Schema = z
  .strictObject({
    Data: z.object({ Beneficiary: z.array(OBBeneficiary5Schema).exactOptional() }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBReadBeneficiary5' })

export type OBReadBeneficiary5 = z.infer<typeof OBReadBeneficiary5Schema>

export const OBRisk2Schema = z
  .strictObject({})
  .meta({
    description:
      'The Risk section is sent by the initiating party to the ASPSP. It is used to specify additional details for risk scoring for Account Info.',
  })
  .meta({ ref: 'OBRisk2' })

export type OBRisk2 = z.infer<typeof OBRisk2Schema>

export const OBReadConsent1Schema = z
  .strictObject({
    Data: z.object({
      ExpirationDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Specified date and time the permissions will expire.\nIf this is not populated, the permissions will be open ended.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      Permissions: z
        .array(
          z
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
            }),
        )
        .min(1),
      TransactionFromDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Specified start date and time for the transaction query period.\nIf this is not populated, the start date will be open ended, and data will be returned from the earliest available transaction.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      TransactionToDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Specified end date and time for the transaction query period.\nIf this is not populated, the end date will be open ended, and data will be returned to the latest available transaction.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
    }),
    Risk: OBRisk2Schema,
  })
  .meta({ ref: 'OBReadConsent1' })

export type OBReadConsent1 = z.infer<typeof OBReadConsent1Schema>

export const OBReadConsentResponse1Schema = z
  .strictObject({
    Data: z.object({
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'Unique identification as assigned to identify the account access consent resource.',
        }),
      CreationDateTime: CreationDateTimeSchema,
      ExpirationDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Specified date and time the permissions will expire.\nIf this is not populated, the permissions will be open ended.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      Permissions: z
        .array(
          z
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
            }),
        )
        .min(1),
      Status: z
        .enum(['Authorised', 'AwaitingAuthorisation', 'Rejected', 'Revoked'])
        .meta({ description: 'Specifies the status of consent resource in code form.' }),
      StatusUpdateDateTime: StatusUpdateDateTimeSchema,
      TransactionFromDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Specified start date and time for the transaction query period.\nIf this is not populated, the start date will be open ended, and data will be returned from the earliest available transaction.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      TransactionToDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Specified end date and time for the transaction query period.\nIf this is not populated, the end date will be open ended, and data will be returned to the latest available transaction.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
    }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
    Risk: OBRisk2Schema,
  })
  .meta({ ref: 'OBReadConsentResponse1' })

export type OBReadConsentResponse1 = z.infer<typeof OBReadConsentResponse1Schema>

export const StartDateTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'Date and time at which the statement period starts.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  })
  .meta({ ref: 'StartDateTime' })

export type StartDateTime = z.infer<typeof StartDateTimeSchema>

export const StatementIdSchema = z
  .string()
  .min(1)
  .max(40)
  .meta({
    description:
      'Unique identifier for the statement resource within an servicing institution. This identifier is both unique and immutable.',
  })
  .meta({ ref: 'StatementId' })

export type StatementId = z.infer<typeof StatementIdSchema>

export const RateSchema = z
  .string()
  .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
  .meta({ description: 'Rate associated with the statement rate type.' })
  .meta({ ref: 'Rate' })

export type Rate = z.infer<typeof RateSchema>

export const StatementReferenceSchema = z
  .string()
  .min(1)
  .max(35)
  .meta({
    description:
      'Unique reference for the statement. This reference may be optionally populated if available.',
  })
  .meta({ ref: 'StatementReference' })

export type StatementReference = z.infer<typeof StatementReferenceSchema>

export const ValueSchema = z
  .string()
  .min(1)
  .max(40)
  .meta({ description: 'Value associated with the statement value type.' })
  .meta({ ref: 'Value' })

export type Value = z.infer<typeof ValueSchema>

export const OBStatement2Schema = z
  .strictObject({
    AccountId: AccountIdSchema,
    CreationDateTime: CreationDateTimeSchema,
    EndDateTime: EndDateTimeSchema,
    StartDateTime: StartDateTimeSchema,
    StatementAmount: z
      .array(
        z
          .object({
            Amount: OBActiveOrHistoricCurrencyAndAmount8Schema,
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Type: OBExternalStatementAmountType1CodeSchema,
          })
          .meta({
            description:
              'Set of elements used to provide details of a generic amount for the statement resource.',
          }),
      )
      .exactOptional(),
    StatementBenefit: z
      .array(
        z
          .object({
            Amount: OBActiveOrHistoricCurrencyAndAmount5Schema,
            Type: OBExternalStatementBenefitType1CodeSchema,
          })
          .meta({
            description:
              'Set of elements used to provide details of a benefit or reward amount for the statement resource.',
          }),
      )
      .exactOptional(),
    StatementDateTime: z
      .array(
        z
          .object({ DateTime: DateTimeSchema, Type: OBExternalStatementDateTimeType1CodeSchema })
          .meta({
            description:
              'Set of elements used to provide details of a generic date time for the statement resource.',
          }),
      )
      .exactOptional(),
    StatementDescription: z
      .array(
        z
          .string()
          .min(1)
          .max(500)
          .meta({
            description: 'Other descriptions that may be available for the statement resource.',
          }),
      )
      .exactOptional(),
    StatementFee: z
      .array(
        z
          .object({
            Amount: OBActiveOrHistoricCurrencyAndAmount6Schema,
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Description: Description1Schema.exactOptional(),
            Frequency: OBExternalStatementFeeFrequency1CodeSchema.exactOptional(),
            Rate: OBRate10Schema.exactOptional(),
            RateType: OBExternalStatementFeeRateType1CodeSchema.exactOptional(),
            Type: OBExternalStatementFeeType1CodeSchema,
          })
          .meta({
            description:
              'Set of elements used to provide details of a fee for the statement resource.',
          }),
      )
      .exactOptional(),
    StatementId: StatementIdSchema.exactOptional(),
    StatementInterest: z
      .array(
        z
          .object({
            Amount: OBActiveOrHistoricCurrencyAndAmount7Schema,
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Description: Description2Schema.exactOptional(),
            Frequency: OBExternalStatementInterestFrequency1CodeSchema.exactOptional(),
            Rate: OBRate11Schema.exactOptional(),
            RateType: OBExternalStatementInterestRateType1CodeSchema.exactOptional(),
            Type: OBExternalStatementInterestType1CodeSchema,
          })
          .meta({
            description:
              'Set of elements used to provide details of a generic interest amount related to the statement resource.',
          }),
      )
      .exactOptional(),
    StatementRate: z
      .array(
        z
          .object({ Rate: RateSchema, Type: OBExternalStatementRateType1CodeSchema })
          .meta({
            description:
              'Set of elements used to provide details of a generic rate related to the statement resource.',
          }),
      )
      .exactOptional(),
    StatementReference: StatementReferenceSchema.exactOptional(),
    StatementValue: z
      .array(
        z
          .object({ Type: OBExternalStatementValueType1CodeSchema, Value: ValueSchema })
          .meta({
            description:
              'Set of elements used to provide details of a generic number value related to the statement resource.',
          }),
      )
      .exactOptional(),
    Type: OBExternalStatementType1CodeSchema,
  })
  .meta({ description: 'Provides further details on a statement resource.' })
  .meta({ ref: 'OBStatement2' })

export type OBStatement2 = z.infer<typeof OBStatement2Schema>

export const OBReadDataStatement2Schema = z
  .strictObject({ Statement: z.array(OBStatement2Schema).exactOptional() })
  .meta({ ref: 'OBReadDataStatement2' })

export type OBReadDataStatement2 = z.infer<typeof OBReadDataStatement2Schema>

export const OBTransactionCashBalanceSchema = z
  .strictObject({
    Amount: z
      .object({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCode1Schema,
      })
      .meta({
        description:
          'Amount of money of the cash balance after a transaction entry is applied to the account..',
      }),
    CreditDebitIndicator: OBCreditDebitCode2Schema,
    Type: OBBalanceType1CodeSchema,
  })
  .meta({
    description:
      'Set of elements used to define the balance as a numerical representation of the net increases and decreases in an account after a transaction entry is applied to the account.',
  })
  .meta({ ref: 'OBTransactionCashBalance' })

export type OBTransactionCashBalance = z.infer<typeof OBTransactionCashBalanceSchema>

export const OBTransactionCardInstrument1Schema = z
  .strictObject({
    AuthorisationType: z
      .enum(['ConsumerDevice', 'Contactless', 'None', 'PIN'])
      .meta({ description: 'The card authorisation type.' })
      .exactOptional(),
    CardSchemeName: z
      .enum(['AmericanExpress', 'Diners', 'Discover', 'MasterCard', 'VISA'])
      .meta({ description: 'Name of the card scheme.' }),
    Identification: z
      .string()
      .min(1)
      .max(34)
      .meta({
        description:
          'Identification assigned by an institution to identify the card instrument used in the transaction. This identification is known by the account owner, and may be masked.',
      })
      .exactOptional(),
    Name: z
      .string()
      .min(1)
      .max(70)
      .meta({ description: 'Name of the cardholder using the card instrument.' })
      .exactOptional(),
  })
  .meta({ description: 'Set of elements to describe the card instrument used in the transaction.' })
  .meta({ ref: 'OBTransactionCardInstrument1' })

export type OBTransactionCardInstrument1 = z.infer<typeof OBTransactionCardInstrument1Schema>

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
      .meta({
        description: 'Identification of the issuer of the proprietary bank transaction code.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Set of elements to fully identify a proprietary bank transaction code.' })
  .meta({ ref: 'ProprietaryBankTransactionCodeStructure1' })

export type ProprietaryBankTransactionCodeStructure1 = z.infer<
  typeof ProprietaryBankTransactionCodeStructure1Schema
>

export const TransactionIdSchema = z
  .string()
  .min(1)
  .max(210)
  .meta({
    description:
      'Unique identifier for the transaction within an servicing institution. This identifier is both unique and immutable.',
  })
  .meta({ ref: 'TransactionId' })

export type TransactionId = z.infer<typeof TransactionIdSchema>

export const TransactionInformationSchema = z
  .string()
  .min(1)
  .max(500)
  .meta({
    description:
      'Further details of the transaction. \nThis is the transaction narrative, which is unstructured text.',
  })
  .meta({ ref: 'TransactionInformation' })

export type TransactionInformation = z.infer<typeof TransactionInformationSchema>

export const OBTransactionMutability1CodeSchema = z
  .enum(['Mutable', 'Immutable'])
  .meta({ description: 'Specifies the Mutability of the Transaction record.' })
  .meta({ ref: 'OBTransactionMutability1Code' })

export type OBTransactionMutability1Code = z.infer<typeof OBTransactionMutability1CodeSchema>

export const TransactionReferenceSchema = z
  .string()
  .min(1)
  .max(210)
  .meta({
    description:
      'Unique reference for the transaction. This reference is optionally populated, and may as an example be the FPID in the Faster Payments context.',
  })
  .meta({ ref: 'TransactionReference' })

export type TransactionReference = z.infer<typeof TransactionReferenceSchema>

export const ValueDateTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'Date and time at which assets become available to the account owner in case of a credit entry, or cease to be available to the account owner in case of a debit transaction entry.\nUsage: If transaction entry status is pending and value date is present, then the value date refers to an expected/requested value date.\nFor transaction entries subject to availability/float and for which availability information is provided, the value date must not be used. In this case the availability component identifies the number of availability days.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  })
  .meta({ ref: 'ValueDateTime' })

export type ValueDateTime = z.infer<typeof ValueDateTimeSchema>

export const OBTransaction6Schema = z
  .strictObject({
    AccountId: AccountIdSchema,
    AddressLine: AddressLineSchema.exactOptional(),
    Amount: OBActiveOrHistoricCurrencyAndAmount9Schema,
    Balance: OBTransactionCashBalanceSchema.exactOptional(),
    BankTransactionCode: OBBankTransactionCodeStructure1Schema.exactOptional(),
    BookingDateTime: BookingDateTimeSchema,
    CardInstrument: OBTransactionCardInstrument1Schema.exactOptional(),
    ChargeAmount: OBActiveOrHistoricCurrencyAndAmount10Schema.exactOptional(),
    CreditDebitIndicator: OBCreditDebitCode1Schema,
    CreditorAccount: OBCashAccount60Schema.exactOptional(),
    CreditorAgent: OBBranchAndFinancialInstitutionIdentification61Schema.exactOptional(),
    CurrencyExchange: OBCurrencyExchange5Schema.exactOptional(),
    DebtorAccount: OBCashAccount61Schema.exactOptional(),
    DebtorAgent: OBBranchAndFinancialInstitutionIdentification62Schema.exactOptional(),
    MerchantDetails: OBMerchantDetails1Schema.exactOptional(),
    ProprietaryBankTransactionCode: ProprietaryBankTransactionCodeStructure1Schema.exactOptional(),
    StatementReference: z.array(StatementReferenceSchema).exactOptional(),
    Status: OBEntryStatus1CodeSchema,
    SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
    TransactionId: TransactionIdSchema.exactOptional(),
    TransactionInformation: TransactionInformationSchema.exactOptional(),
    TransactionMutability: OBTransactionMutability1CodeSchema.exactOptional(),
    TransactionReference: TransactionReferenceSchema.exactOptional(),
    ValueDateTime: ValueDateTimeSchema.exactOptional(),
  })
  .meta({ description: 'Provides further details on an entry in the report.' })
  .meta({ ref: 'OBTransaction6' })

export type OBTransaction6 = z.infer<typeof OBTransaction6Schema>

export const OBReadDataTransaction6Schema = z
  .strictObject({ Transaction: z.array(OBTransaction6Schema).exactOptional() })
  .meta({ ref: 'OBReadDataTransaction6' })

export type OBReadDataTransaction6 = z.infer<typeof OBReadDataTransaction6Schema>

export const PreviousPaymentDateTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'Date of most recent direct debit collection.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  })
  .meta({ ref: 'PreviousPaymentDateTime' })

export type PreviousPaymentDateTime = z.infer<typeof PreviousPaymentDateTimeSchema>

export const OBReadDirectDebit2Schema = z
  .strictObject({
    Data: z.object({
      DirectDebit: z
        .array(
          z
            .object({
              AccountId: AccountIdSchema,
              DirectDebitId: DirectDebitIdSchema.exactOptional(),
              DirectDebitStatusCode: OBExternalDirectDebitStatus1CodeSchema.exactOptional(),
              Frequency: z
                .string()
                .meta({
                  description:
                    'Regularity with which direct debit instructions are to be created and processed.',
                })
                .exactOptional(),
              MandateIdentification: MandateIdentificationSchema,
              Name: Name2Schema,
              PreviousPaymentAmount: OBActiveOrHistoricCurrencyAndAmount0Schema.exactOptional(),
              PreviousPaymentDateTime: PreviousPaymentDateTimeSchema.exactOptional(),
            })
            .meta({ description: 'Account to or from which a cash entry is made.' }),
        )
        .exactOptional(),
    }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBReadDirectDebit2' })

export type OBReadDirectDebit2 = z.infer<typeof OBReadDirectDebit2Schema>

export const OBReadOffer1Schema = z
  .strictObject({
    Data: z.object({
      Offer: z
        .array(
          z.object({
            AccountId: AccountIdSchema,
            Amount: z
              .object({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCode1Schema,
              })
              .meta({ description: 'Amount of money associated with the offer type.' })
              .exactOptional(),
            Description: z
              .string()
              .min(1)
              .max(500)
              .meta({ description: 'Further details of the offer.' })
              .exactOptional(),
            EndDateTime: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'Date and time at which the offer ends.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              })
              .exactOptional(),
            Fee: z
              .object({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCode1Schema,
              })
              .meta({ description: 'Fee associated with the offer type.' })
              .exactOptional(),
            OfferId: z
              .string()
              .min(1)
              .max(40)
              .meta({
                description:
                  'A unique and immutable identifier used to identify the offer resource. This identifier has no meaning to the account owner.',
              })
              .exactOptional(),
            OfferType: z
              .enum([
                'BalanceTransfer',
                'LimitIncrease',
                'MoneyTransfer',
                'Other',
                'PromotionalRate',
              ])
              .meta({ description: 'Offer type, in a coded form.' })
              .exactOptional(),
            Rate: z
              .string()
              .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
              .meta({ description: 'Rate associated with the offer type.' })
              .exactOptional(),
            StartDateTime: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'Date and time at which the offer starts.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              })
              .exactOptional(),
            Term: z
              .string()
              .min(1)
              .max(500)
              .meta({ description: 'Further details of the term of the offer.' })
              .exactOptional(),
            URL: z
              .string()
              .min(1)
              .max(256)
              .meta({
                description:
                  'URL (Uniform Resource Locator) where documentation on the offer can be found',
              })
              .exactOptional(),
            Value: z
              .int()
              .meta({ description: 'Value associated with the offer type.' })
              .exactOptional(),
          }),
        )
        .exactOptional(),
    }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBReadOffer1' })

export type OBReadOffer1 = z.infer<typeof OBReadOffer1Schema>

export const OBReadParty2Schema = z
  .strictObject({
    Data: z.object({ Party: OBParty2Schema.exactOptional() }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBReadParty2' })

export type OBReadParty2 = z.infer<typeof OBReadParty2Schema>

export const OBReadParty3Schema = z
  .strictObject({
    Data: z.object({ Party: z.array(OBParty2Schema).exactOptional() }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBReadParty3' })

export type OBReadParty3 = z.infer<typeof OBReadParty3Schema>

export const OBInterestCalculationMethod1CodeSchema = z
  .enum(['ITCO', 'ITOT', 'ITSI'])
  .meta({ description: 'Methods of calculating interest' })
  .meta({ ref: 'OB_InterestCalculationMethod1Code' })

export type OBInterestCalculationMethod1Code = z.infer<
  typeof OBInterestCalculationMethod1CodeSchema
>

export const OBCodeMnemonicSchema = z
  .string()
  .regex(/^\\w{0,4}$/)
  .meta({ description: 'The four letter Mnemonic used within an XML file to identify a code' })
  .meta({ ref: 'OB_CodeMnemonic' })

export type OBCodeMnemonic = z.infer<typeof OBCodeMnemonicSchema>

export const OBOtherCodeType10Schema = z
  .strictObject({
    Code: OBCodeMnemonicSchema.exactOptional(),
    Description: Description3Schema,
    Name: Name4Schema,
  })
  .meta({ ref: 'OB_OtherCodeType1_0' })

export type OBOtherCodeType10 = z.infer<typeof OBOtherCodeType10Schema>

export const OBInterestFixedVariableType1CodeSchema = z
  .enum(['INFI', 'INVA'])
  .meta({ description: 'Type of interest rate, Fixed or Variable' })
  .meta({ ref: 'OB_InterestFixedVariableType1Code' })

export type OBInterestFixedVariableType1Code = z.infer<
  typeof OBInterestFixedVariableType1CodeSchema
>

export const OBOtherCodeType11Schema = z
  .strictObject({
    Code: OBCodeMnemonicSchema.exactOptional(),
    Description: Description3Schema,
    Name: Name4Schema,
  })
  .meta({
    description: 'Other application frequencies that are not available in the standard code list',
  })
  .meta({ ref: 'OB_OtherCodeType1_1' })

export type OBOtherCodeType11 = z.infer<typeof OBOtherCodeType11Schema>

export const OBOtherCodeType12Schema = z
  .strictObject({
    Code: OBCodeMnemonicSchema.exactOptional(),
    Description: Description3Schema,
    Name: Name4Schema,
  })
  .meta({
    description: 'Other calculation frequency which is not available in the standard code set.',
  })
  .meta({ ref: 'OB_OtherCodeType1_2' })

export type OBOtherCodeType12 = z.infer<typeof OBOtherCodeType12Schema>

export const OBFeeFrequency1Code4Schema = z
  .enum([
    'FEAC',
    'FEAO',
    'FECP',
    'FEDA',
    'FEHO',
    'FEI',
    'FEMO',
    'FEOA',
    'FEOT',
    'FEPC',
    'FEPH',
    'FEPO',
    'FEPS',
    'FEPT',
    'FEPTA',
    'FEPTP',
    'FEQU',
    'FESM',
    'FEST',
    'FEWE',
    'FEYE',
  ])
  .meta({ description: 'Period e.g. day, week, month etc. for which the fee/charge is capped' })
  .meta({ ref: 'OB_FeeFrequency1Code_4' })

export type OBFeeFrequency1Code4 = z.infer<typeof OBFeeFrequency1Code4Schema>

export const OBAmount14Schema = z
  .string()
  .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
  .meta({
    description:
      'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
  })
  .meta({ ref: 'OB_Amount1_4' })

export type OBAmount14 = z.infer<typeof OBAmount14Schema>

export const OBMinMaxType1CodeSchema = z
  .enum(['FMMN', 'FMMX'])
  .meta({ description: 'Min Max type' })
  .meta({ ref: 'OB_MinMaxType1Code' })

export type OBMinMaxType1Code = z.infer<typeof OBMinMaxType1CodeSchema>

export const OBFeeFrequency1Code2Schema = z
  .enum([
    'FEAC',
    'FEAO',
    'FECP',
    'FEDA',
    'FEHO',
    'FEI',
    'FEMO',
    'FEOA',
    'FEOT',
    'FEPC',
    'FEPH',
    'FEPO',
    'FEPS',
    'FEPT',
    'FEPTA',
    'FEPTP',
    'FEQU',
    'FESM',
    'FEST',
    'FEWE',
    'FEYE',
  ])
  .meta({ description: 'How frequently the fee/charge is applied to the account' })
  .meta({ ref: 'OB_FeeFrequency1Code_2' })

export type OBFeeFrequency1Code2 = z.infer<typeof OBFeeFrequency1Code2Schema>

export const OBFeeFrequency1Code3Schema = z
  .enum([
    'FEAC',
    'FEAO',
    'FECP',
    'FEDA',
    'FEHO',
    'FEI',
    'FEMO',
    'FEOA',
    'FEOT',
    'FEPC',
    'FEPH',
    'FEPO',
    'FEPS',
    'FEPT',
    'FEPTA',
    'FEPTP',
    'FEQU',
    'FESM',
    'FEST',
    'FEWE',
    'FEYE',
  ])
  .meta({ description: 'How frequently the fee/charge is calculated' })
  .meta({ ref: 'OB_FeeFrequency1Code_3' })

export type OBFeeFrequency1Code3 = z.infer<typeof OBFeeFrequency1Code3Schema>

export const OBAmount13Schema = z
  .string()
  .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
  .meta({
    description:
      'Fee Amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
  })
  .meta({ ref: 'OB_Amount1_3' })

export type OBAmount13 = z.infer<typeof OBAmount13Schema>

export const OBRate112Schema = z
  .string()
  .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
  .meta({
    description:
      'Rate charged for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
  })
  .meta({ ref: 'OB_Rate1_1' })

export type OBRate112 = z.infer<typeof OBRate112Schema>

export const OBInterestRateType1Code1Schema = z
  .enum(['INBB', 'INFR', 'INGR', 'INLR', 'INNE', 'INOT'])
  .meta({
    description:
      'Rate type for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
  })
  .meta({ ref: 'OB_InterestRateType1Code_1' })

export type OBInterestRateType1Code1 = z.infer<typeof OBInterestRateType1Code1Schema>

export const OBFeeType1CodeSchema = z
  .enum(['FEPF', 'FTOT', 'FYAF', 'FYAM', 'FYAQ', 'FYCP', 'FYDB', 'FYMI', 'FYXX'])
  .meta({ description: 'Fee/Charge Type' })
  .meta({ ref: 'OB_FeeType1Code' })

export type OBFeeType1Code = z.infer<typeof OBFeeType1CodeSchema>

export const OBOtherCodeType16Schema = z
  .strictObject({
    Code: OBCodeMnemonicSchema.exactOptional(),
    Description: Description3Schema,
    Name: Name4Schema,
  })
  .meta({ description: 'Other application frequencies not covered in the standard code list' })
  .meta({ ref: 'OB_OtherCodeType1_6' })

export type OBOtherCodeType16 = z.infer<typeof OBOtherCodeType16Schema>

export const OBOtherCodeType17Schema = z
  .strictObject({
    Code: OBCodeMnemonicSchema.exactOptional(),
    Description: Description3Schema,
    Name: Name4Schema,
  })
  .meta({ description: 'Other calculation frequency which is not available in standard code set.' })
  .meta({ ref: 'OB_OtherCodeType1_7' })

export type OBOtherCodeType17 = z.infer<typeof OBOtherCodeType17Schema>

export const OBOtherCodeType15Schema = z
  .strictObject({
    Code: OBCodeMnemonicSchema.exactOptional(),
    Description: Description3Schema,
    Name: Name4Schema,
  })
  .meta({ description: 'Other fee rate type which is not in the standard rate type list' })
  .meta({ ref: 'OB_OtherCodeType1_5' })

export type OBOtherCodeType15 = z.infer<typeof OBOtherCodeType15Schema>

export const OBFeeCategory1CodeSchema = z
  .enum(['FCOT', 'FCRE', 'FCSV'])
  .meta({ description: 'Categorisation of fees and charges into standard categories.' })
  .meta({ ref: 'OB_FeeCategory1Code' })

export type OBFeeCategory1Code = z.infer<typeof OBFeeCategory1CodeSchema>

export const OBOtherFeeChargeDetailTypeSchema = z
  .strictObject({
    Code: OBCodeMnemonicSchema.exactOptional(),
    Description: Description3Schema,
    FeeCategory: OBFeeCategory1CodeSchema,
    Name: Name4Schema,
  })
  .meta({ description: 'Other Fee/charge type which is not available in the standard code set' })
  .meta({ ref: 'OB_OtherFeeChargeDetailType' })

export type OBOtherFeeChargeDetailType = z.infer<typeof OBOtherFeeChargeDetailTypeSchema>

export const OBPeriod1CodeSchema = z
  .enum(['PACT', 'PDAY', 'PHYR', 'PMTH', 'PQTR', 'PWEK', 'PYER'])
  .meta({ description: 'Period e.g. day, week, month etc. for which the fee/charge is capped' })
  .meta({ ref: 'OB_Period1Code' })

export type OBPeriod1Code = z.infer<typeof OBPeriod1CodeSchema>

export const OBOtherCodeType18Schema = z
  .strictObject({
    Code: OBCodeMnemonicSchema.exactOptional(),
    Description: Description3Schema,
    Name: Name4Schema,
  })
  .meta({ description: 'Other fee rate type which is not available in the standard code set' })
  .meta({ ref: 'OB_OtherCodeType1_8' })

export type OBOtherCodeType18 = z.infer<typeof OBOtherCodeType18Schema>

export const OBAmount10Schema = z
  .string()
  .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
  .meta({ description: 'Cap amount charged for a fee/charge' })
  .meta({ ref: 'OB_Amount1_0' })

export type OBAmount10 = z.infer<typeof OBAmount10Schema>

export const OBFeeFrequency1Code0Schema = z
  .enum([
    'FEAC',
    'FEAO',
    'FECP',
    'FEDA',
    'FEHO',
    'FEI',
    'FEMO',
    'FEOA',
    'FEOT',
    'FEPC',
    'FEPH',
    'FEPO',
    'FEPS',
    'FEPT',
    'FEPTA',
    'FEPTP',
    'FEQU',
    'FESM',
    'FEST',
    'FEWE',
    'FEYE',
  ])
  .meta({ description: 'Frequency at which the overdraft charge is applied to the account' })
  .meta({ ref: 'OB_FeeFrequency1Code_0' })

export type OBFeeFrequency1Code0 = z.infer<typeof OBFeeFrequency1Code0Schema>

export const OBFeeFrequency1Code1Schema = z
  .enum([
    'FEAC',
    'FEAO',
    'FECP',
    'FEDA',
    'FEHO',
    'FEI',
    'FEMO',
    'FEOA',
    'FEOT',
    'FEPC',
    'FEPH',
    'FEPO',
    'FEPS',
    'FEPT',
    'FEPTA',
    'FEPTP',
    'FEQU',
    'FESM',
    'FEST',
    'FEWE',
    'FEYE',
  ])
  .meta({ description: 'How often is the overdraft fee/charge calculated for the account.' })
  .meta({ ref: 'OB_FeeFrequency1Code_1' })

export type OBFeeFrequency1Code1 = z.infer<typeof OBFeeFrequency1Code1Schema>

export const OBAmount12Schema = z
  .string()
  .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
  .meta({
    description:
      'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
  })
  .meta({ ref: 'OB_Amount1_2' })

export type OBAmount12 = z.infer<typeof OBAmount12Schema>

export const OBRate102Schema = z
  .string()
  .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
  .meta({
    description:
      'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
  })
  .meta({ ref: 'OB_Rate1_0' })

export type OBRate102 = z.infer<typeof OBRate102Schema>

export const OBInterestRateType1Code0Schema = z
  .enum(['INBB', 'INFR', 'INGR', 'INLR', 'INNE', 'INOT'])
  .meta({
    description:
      'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
  })
  .meta({ ref: 'OB_InterestRateType1Code_0' })

export type OBInterestRateType1Code0 = z.infer<typeof OBInterestRateType1Code0Schema>

export const OBOverdraftFeeType1CodeSchema = z
  .enum([
    'FBAO',
    'FBAR',
    'FBEB',
    'FBIT',
    'FBOR',
    'FBOS',
    'FBSC',
    'FBTO',
    'FBUB',
    'FBUT',
    'FTOT',
    'FTUT',
  ])
  .meta({ description: 'Overdraft fee type' })
  .meta({ ref: 'OB_OverdraftFeeType1Code' })

export type OBOverdraftFeeType1Code = z.infer<typeof OBOverdraftFeeType1CodeSchema>

export const OBAmount11Schema = z
  .string()
  .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
  .meta({
    description:
      'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
  })
  .meta({ ref: 'OB_Amount1_1' })

export type OBAmount11 = z.infer<typeof OBAmount11Schema>

export const OBOtherCodeType14Schema = z
  .strictObject({
    Code: OBCodeMnemonicSchema.exactOptional(),
    Description: Description3Schema,
    Name: Name4Schema,
  })
  .meta({ description: 'Other fee rate type code which is not available in the standard code set' })
  .meta({ ref: 'OB_OtherCodeType1_4' })

export type OBOtherCodeType14 = z.infer<typeof OBOtherCodeType14Schema>

export const OBOtherCodeType13Schema = z
  .strictObject({
    Code: OBCodeMnemonicSchema.exactOptional(),
    Description: Description3Schema,
    Name: Name4Schema,
  })
  .meta({ description: 'Other Fee type which is not available in the standard code set' })
  .meta({ ref: 'OB_OtherCodeType1_3' })

export type OBOtherCodeType13 = z.infer<typeof OBOtherCodeType13Schema>

export const OBReadProduct2Schema = z
  .strictObject({
    Data: z
      .object({
        Product: z
          .array(
            z
              .object({
                AccountId: AccountIdSchema,
                BCA: OBBCAData1Schema.exactOptional(),
                MarketingStateId: z
                  .string()
                  .min(1)
                  .max(35)
                  .meta({
                    description:
                      'Unique and unambiguous identification of a  Product Marketing State.',
                  })
                  .exactOptional(),
                OtherProductType: z
                  .object({
                    CreditInterest: z
                      .object({
                        TierBandSet: z
                          .array(
                            z
                              .object({
                                CalculationMethod:
                                  OBInterestCalculationMethod1CodeSchema.exactOptional(),
                                Destination: z
                                  .enum(['INOT', 'INPA', 'INSC'])
                                  .meta({
                                    description:
                                      'Describes whether accrued interest is payable only to the BCA or to another bank account',
                                  }),
                                Notes: z
                                  .array(
                                    z
                                      .string()
                                      .min(1)
                                      .max(2000)
                                      .meta({
                                        description:
                                          'Optional additional notes to supplement the Tier Band Set details',
                                      }),
                                  )
                                  .exactOptional(),
                                OtherCalculationMethod: OBOtherCodeType10Schema.exactOptional(),
                                OtherDestination: OBOtherCodeType10Schema.exactOptional(),
                                TierBand: z
                                  .array(
                                    z
                                      .object({
                                        AER: z
                                          .string()
                                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \nRead more: Annual Equivalent Rate (AER) http://www.investopedia.com/terms/a/aer.asp#ixzz4gfR7IO1A',
                                          }),
                                        ApplicationFrequency: z
                                          .enum([
                                            'FQAT',
                                            'FQDY',
                                            'FQHY',
                                            'FQMY',
                                            'FQOT',
                                            'FQQY',
                                            'FQSD',
                                            'FQWY',
                                            'FQYY',
                                          ])
                                          .meta({
                                            description:
                                              "How often is interest applied to the Product for this tier/band i.e. how often the financial institution pays accumulated interest to the customer's account.",
                                          }),
                                        BankInterestRate: z
                                          .string()
                                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({ description: 'Bank Interest for the product' })
                                          .exactOptional(),
                                        BankInterestRateType: z
                                          .enum(['INBB', 'INFR', 'INGR', 'INLR', 'INNE', 'INOT'])
                                          .meta({
                                            description:
                                              "Interest rate types, other than AER, which financial institutions may use to describe the annual interest rate payable to the account holder's account.",
                                          })
                                          .exactOptional(),
                                        CalculationFrequency: z
                                          .enum([
                                            'FQAT',
                                            'FQDY',
                                            'FQHY',
                                            'FQMY',
                                            'FQOT',
                                            'FQQY',
                                            'FQSD',
                                            'FQWY',
                                            'FQYY',
                                          ])
                                          .meta({
                                            description:
                                              'How often is credit interest calculated for the account.',
                                          })
                                          .exactOptional(),
                                        DepositInterestAppliedCoverage: z
                                          .enum(['INBA', 'INTI', 'INWH'])
                                          .meta({
                                            description: 'Amount on which Interest applied.',
                                          })
                                          .exactOptional(),
                                        FixedVariableInterestRateType:
                                          OBInterestFixedVariableType1CodeSchema,
                                        Identification: z
                                          .string()
                                          .min(1)
                                          .max(35)
                                          .meta({
                                            description:
                                              'Unique and unambiguous identification of a  Tier Band for the Product.',
                                          })
                                          .exactOptional(),
                                        Notes: z
                                          .array(
                                            z
                                              .string()
                                              .min(1)
                                              .max(2000)
                                              .meta({
                                                description:
                                                  'Optional additional notes to supplement the Tier Band details',
                                              }),
                                          )
                                          .exactOptional(),
                                        OtherApplicationFrequency:
                                          OBOtherCodeType11Schema.exactOptional(),
                                        OtherBankInterestType: z
                                          .object({
                                            Code: OBCodeMnemonicSchema.exactOptional(),
                                            Description: Description3Schema,
                                            Name: Name4Schema,
                                          })
                                          .meta({
                                            description:
                                              'Other interest rate types which are not available in the standard code list',
                                          })
                                          .exactOptional(),
                                        OtherCalculationFrequency:
                                          OBOtherCodeType12Schema.exactOptional(),
                                        TierValueMaximum: z
                                          .string()
                                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'Maximum deposit value for which the credit interest tier applies.',
                                          })
                                          .exactOptional(),
                                        TierValueMinimum: z
                                          .string()
                                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'Minimum deposit value for which the credit interest tier applies.',
                                          }),
                                      })
                                      .meta({ description: 'Tier Band Details' }),
                                  )
                                  .min(1),
                                TierBandMethod: z
                                  .enum(['INBA', 'INTI', 'INWH'])
                                  .meta({
                                    description:
                                      "The methodology of how credit interest is paid/applied. It can be:-\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n3. Whole\nThe same interest rate is applied irrespective of the product holder's account balance",
                                  }),
                              })
                              .meta({
                                description:
                                  'The group of tiers or bands for which credit interest can be applied.',
                              }),
                          )
                          .min(1),
                      })
                      .meta({
                        description:
                          'Details about the interest that may be payable to the Account holders',
                      })
                      .exactOptional(),
                    Description: z
                      .string()
                      .min(1)
                      .max(350)
                      .meta({
                        description: 'Description of the Product associated with the account',
                      }),
                    LoanInterest: z
                      .object({
                        LoanInterestTierBandSet: z
                          .array(
                            z
                              .object({
                                CalculationMethod: OBInterestCalculationMethod1CodeSchema,
                                Identification: z
                                  .string()
                                  .min(1)
                                  .max(35)
                                  .meta({
                                    description:
                                      'Loan interest tierbandset identification. Used by  loan providers for internal use purpose.',
                                  })
                                  .exactOptional(),
                                LoanInterestFeesCharges: z
                                  .array(
                                    z
                                      .object({
                                        LoanInterestFeeChargeCap: z
                                          .array(
                                            z
                                              .object({
                                                CappingPeriod:
                                                  OBFeeFrequency1Code4Schema.exactOptional(),
                                                FeeCapAmount: OBAmount14Schema.exactOptional(),
                                                FeeCapOccurrence: Number1Schema.exactOptional(),
                                                FeeType: z
                                                  .array(
                                                    z
                                                      .enum([
                                                        'FEPF',
                                                        'FTOT',
                                                        'FYAF',
                                                        'FYAM',
                                                        'FYAQ',
                                                        'FYCP',
                                                        'FYDB',
                                                        'FYMI',
                                                        'FYXX',
                                                      ])
                                                      .meta({
                                                        description:
                                                          'Fee/charge type which is being capped',
                                                      }),
                                                  )
                                                  .min(1),
                                                MinMaxType: OBMinMaxType1CodeSchema,
                                                Notes: z
                                                  .array(
                                                    z
                                                      .string()
                                                      .min(1)
                                                      .max(2000)
                                                      .meta({
                                                        description:
                                                          'Free text for adding  extra details for fee charge cap',
                                                      }),
                                                  )
                                                  .exactOptional(),
                                                OtherFeeType: z
                                                  .array(
                                                    z
                                                      .object({
                                                        Code: OBCodeMnemonicSchema.exactOptional(),
                                                        Description: Description3Schema,
                                                        Name: Name4Schema,
                                                      })
                                                      .meta({
                                                        description:
                                                          'Other fee type code which is not available in the standard code set',
                                                      }),
                                                  )
                                                  .exactOptional(),
                                              })
                                              .meta({
                                                description:
                                                  'Details about any caps (minimum/maximum charges) that apply to a particular fee/charge',
                                              }),
                                          )
                                          .exactOptional(),
                                        LoanInterestFeeChargeDetail: z
                                          .array(
                                            z
                                              .object({
                                                ApplicationFrequency: OBFeeFrequency1Code2Schema,
                                                CalculationFrequency: OBFeeFrequency1Code3Schema,
                                                FeeAmount: OBAmount13Schema.exactOptional(),
                                                FeeRate: OBRate112Schema.exactOptional(),
                                                FeeRateType:
                                                  OBInterestRateType1Code1Schema.exactOptional(),
                                                FeeType: OBFeeType1CodeSchema,
                                                NegotiableIndicator: z
                                                  .boolean()
                                                  .meta({
                                                    description:
                                                      'Fee/charge which is usually negotiable rather than a fixed amount',
                                                  })
                                                  .exactOptional(),
                                                Notes: z
                                                  .array(
                                                    z
                                                      .string()
                                                      .min(1)
                                                      .max(2000)
                                                      .meta({
                                                        description:
                                                          'Optional additional notes to supplement the fee/charge details.',
                                                      }),
                                                  )
                                                  .exactOptional(),
                                                OtherApplicationFrequency:
                                                  OBOtherCodeType16Schema.exactOptional(),
                                                OtherCalculationFrequency:
                                                  OBOtherCodeType17Schema.exactOptional(),
                                                OtherFeeRateType:
                                                  OBOtherCodeType15Schema.exactOptional(),
                                                OtherFeeType:
                                                  OBOtherFeeChargeDetailTypeSchema.exactOptional(),
                                              })
                                              .meta({ description: 'Other fees/charges details' }),
                                          )
                                          .min(1),
                                      })
                                      .meta({
                                        description:
                                          'Contains details of fees and charges which are not associated with either LoanRepayment or features/benefits',
                                      }),
                                  )
                                  .exactOptional(),
                                LoanInterestTierBand: z
                                  .array(
                                    z
                                      .object({
                                        FixedVariableInterestRateType:
                                          OBInterestFixedVariableType1CodeSchema,
                                        Identification: z
                                          .string()
                                          .min(1)
                                          .max(35)
                                          .meta({
                                            description:
                                              'Unique and unambiguous identification of a  Tier Band for a SME Loan.',
                                          })
                                          .exactOptional(),
                                        LoanInterestFeesCharges: z
                                          .array(
                                            z
                                              .object({
                                                LoanInterestFeeChargeCap: z
                                                  .array(
                                                    z
                                                      .object({
                                                        CappingPeriod:
                                                          OBFeeFrequency1Code4Schema.exactOptional(),
                                                        FeeCapAmount:
                                                          OBAmount14Schema.exactOptional(),
                                                        FeeCapOccurrence:
                                                          Number1Schema.exactOptional(),
                                                        FeeType: z
                                                          .array(
                                                            z
                                                              .enum([
                                                                'FEPF',
                                                                'FTOT',
                                                                'FYAF',
                                                                'FYAM',
                                                                'FYAQ',
                                                                'FYCP',
                                                                'FYDB',
                                                                'FYMI',
                                                                'FYXX',
                                                              ])
                                                              .meta({
                                                                description:
                                                                  'Fee/charge type which is being capped',
                                                              }),
                                                          )
                                                          .min(1),
                                                        MinMaxType: OBMinMaxType1CodeSchema,
                                                        Notes: z
                                                          .array(
                                                            z
                                                              .string()
                                                              .min(1)
                                                              .max(2000)
                                                              .meta({
                                                                description:
                                                                  'Free text for adding  extra details for fee charge cap',
                                                              }),
                                                          )
                                                          .exactOptional(),
                                                        OtherFeeType: z
                                                          .array(
                                                            z
                                                              .object({
                                                                Code: OBCodeMnemonicSchema.exactOptional(),
                                                                Description: Description3Schema,
                                                                Name: Name4Schema,
                                                              })
                                                              .meta({
                                                                description:
                                                                  'Other fee type code which is not available in the standard code set',
                                                              }),
                                                          )
                                                          .exactOptional(),
                                                      })
                                                      .meta({
                                                        description:
                                                          'Details about any caps (minimum/maximum charges) that apply to a particular fee/charge',
                                                      }),
                                                  )
                                                  .exactOptional(),
                                                LoanInterestFeeChargeDetail: z
                                                  .array(
                                                    z
                                                      .object({
                                                        ApplicationFrequency:
                                                          OBFeeFrequency1Code2Schema,
                                                        CalculationFrequency:
                                                          OBFeeFrequency1Code3Schema,
                                                        FeeAmount: OBAmount13Schema.exactOptional(),
                                                        FeeRate: OBRate112Schema.exactOptional(),
                                                        FeeRateType:
                                                          OBInterestRateType1Code1Schema.exactOptional(),
                                                        FeeType: OBFeeType1CodeSchema,
                                                        NegotiableIndicator: z
                                                          .boolean()
                                                          .meta({
                                                            description:
                                                              'Fee/charge which is usually negotiable rather than a fixed amount',
                                                          })
                                                          .exactOptional(),
                                                        Notes: z
                                                          .array(
                                                            z
                                                              .string()
                                                              .min(1)
                                                              .max(2000)
                                                              .meta({
                                                                description:
                                                                  'Optional additional notes to supplement the fee/charge details.',
                                                              }),
                                                          )
                                                          .exactOptional(),
                                                        OtherApplicationFrequency:
                                                          OBOtherCodeType16Schema.exactOptional(),
                                                        OtherCalculationFrequency:
                                                          OBOtherCodeType17Schema.exactOptional(),
                                                        OtherFeeRateType:
                                                          OBOtherCodeType15Schema.exactOptional(),
                                                        OtherFeeType:
                                                          OBOtherFeeChargeDetailTypeSchema.exactOptional(),
                                                      })
                                                      .meta({
                                                        description: 'Other fees/charges details',
                                                      }),
                                                  )
                                                  .min(1),
                                              })
                                              .meta({
                                                description:
                                                  'Contains details of fees and charges which are not associated with either LoanRepayment or features/benefits',
                                              }),
                                          )
                                          .exactOptional(),
                                        LoanProviderInterestRate: z
                                          .string()
                                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'Loan provider Interest for the SME Loan product',
                                          })
                                          .exactOptional(),
                                        LoanProviderInterestRateType: z
                                          .enum(['INBB', 'INFR', 'INGR', 'INLR', 'INNE', 'INOT'])
                                          .meta({
                                            description:
                                              'Interest rate types, other than APR, which financial institutions may use to describe the annual interest rate payable for the SME Loan.',
                                          })
                                          .exactOptional(),
                                        MaxTermPeriod: z
                                          .enum([
                                            'PACT',
                                            'PDAY',
                                            'PHYR',
                                            'PMTH',
                                            'PQTR',
                                            'PWEK',
                                            'PYER',
                                          ])
                                          .meta({
                                            description:
                                              'The unit of period (days, weeks, months etc.) of the Maximum Term',
                                          })
                                          .exactOptional(),
                                        MinTermPeriod: z
                                          .enum([
                                            'PACT',
                                            'PDAY',
                                            'PHYR',
                                            'PMTH',
                                            'PQTR',
                                            'PWEK',
                                            'PYER',
                                          ])
                                          .meta({
                                            description:
                                              'The unit of period (days, weeks, months etc.) of the Minimum Term',
                                          }),
                                        Notes: z
                                          .array(
                                            z
                                              .string()
                                              .min(1)
                                              .max(2000)
                                              .meta({
                                                description:
                                                  'Optional additional notes to supplement the Tier Band details',
                                              }),
                                          )
                                          .exactOptional(),
                                        OtherLoanProviderInterestRateType: z
                                          .object({
                                            Code: OBCodeMnemonicSchema.exactOptional(),
                                            Description: Description3Schema,
                                            Name: Name4Schema,
                                          })
                                          .meta({
                                            description:
                                              'Other loan interest rate types which are not available in the standard code list',
                                          })
                                          .exactOptional(),
                                        RepAPR: z
                                          .string()
                                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \nFor SME Loan, this APR is the representative APR which includes any account fees.',
                                          }),
                                        TierValueMaxTerm: z
                                          .int()
                                          .meta({
                                            description:
                                              'Maximum loan term for which the loan interest tier applies.',
                                          })
                                          .exactOptional(),
                                        TierValueMaximum: z
                                          .string()
                                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'Maximum loan value for which the loan interest tier applies.',
                                          })
                                          .exactOptional(),
                                        TierValueMinTerm: z
                                          .int()
                                          .meta({
                                            description:
                                              'Minimum loan term for which the loan interest tier applies.',
                                          }),
                                        TierValueMinimum: z
                                          .string()
                                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'Minimum loan value for which the loan interest tier applies.',
                                          }),
                                      })
                                      .meta({ description: 'Tier Band Details' }),
                                  )
                                  .min(1),
                                Notes: z
                                  .array(
                                    z
                                      .string()
                                      .min(1)
                                      .max(2000)
                                      .meta({
                                        description:
                                          'Optional additional notes to supplement the Tier Band Set details',
                                      }),
                                  )
                                  .exactOptional(),
                                OtherCalculationMethod: OBOtherCodeType10Schema.exactOptional(),
                                TierBandMethod: z
                                  .enum(['INBA', 'INTI', 'INWH'])
                                  .meta({
                                    description:
                                      'The methodology of how credit interest is charged. It can be:-\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n3. Whole\nThe same interest rate is applied irrespective of the SME Loan balance',
                                  }),
                              })
                              .meta({
                                description:
                                  'The group of tiers or bands for which debit interest can be applied.',
                              }),
                          )
                          .min(1),
                        Notes: z
                          .array(
                            z
                              .string()
                              .min(1)
                              .max(2000)
                              .meta({
                                description:
                                  'Optional additional notes to supplement the LoanInterest',
                              }),
                          )
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'Details about the interest that may be payable to the SME Loan holders',
                      })
                      .exactOptional(),
                    Name: z
                      .string()
                      .min(1)
                      .max(350)
                      .meta({ description: 'Long name associated with the product' }),
                    OtherFeesCharges: z
                      .array(
                        z
                          .object({
                            FeeChargeCap: z
                              .array(
                                z
                                  .object({
                                    CappingPeriod: OBPeriod1CodeSchema.exactOptional(),
                                    FeeCapAmount: OBAmount14Schema.exactOptional(),
                                    FeeCapOccurrence: Number1Schema.exactOptional(),
                                    FeeType: z
                                      .array(
                                        z
                                          .enum([
                                            'FEPF',
                                            'FTOT',
                                            'FYAF',
                                            'FYAM',
                                            'FYAQ',
                                            'FYCP',
                                            'FYDB',
                                            'FYMI',
                                            'FYXX',
                                          ])
                                          .meta({
                                            description: 'Fee/charge type which is being capped',
                                          }),
                                      )
                                      .min(1),
                                    MinMaxType: OBMinMaxType1CodeSchema,
                                    Notes: z
                                      .array(
                                        z
                                          .string()
                                          .min(1)
                                          .max(2000)
                                          .meta({
                                            description:
                                              'Free text for adding  extra details for fee charge cap',
                                          }),
                                      )
                                      .exactOptional(),
                                    OtherFeeType: z
                                      .array(
                                        z
                                          .object({
                                            Code: OBCodeMnemonicSchema.exactOptional(),
                                            Description: Description3Schema,
                                            Name: Name4Schema,
                                          })
                                          .meta({
                                            description:
                                              'Other fee type code which is not available in the standard code set',
                                          }),
                                      )
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description:
                                      'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                                  }),
                              )
                              .exactOptional(),
                            FeeChargeDetail: z
                              .array(
                                z
                                  .object({
                                    ApplicationFrequency: OBFeeFrequency1Code2Schema,
                                    CalculationFrequency:
                                      OBFeeFrequency1Code3Schema.exactOptional(),
                                    FeeAmount: OBAmount13Schema.exactOptional(),
                                    FeeApplicableRange: z
                                      .object({
                                        MaximumAmount: z
                                          .string()
                                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'Maximum Amount on which fee is applicable (where it is expressed as an amount)',
                                          })
                                          .exactOptional(),
                                        MaximumRate: z
                                          .string()
                                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'Maximum rate on which fee/charge is applicable(where it is expressed as an rate)',
                                          })
                                          .exactOptional(),
                                        MinimumAmount: z
                                          .string()
                                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'Minimum Amount on which fee/charge is applicable (where it is expressed as an amount)',
                                          })
                                          .exactOptional(),
                                        MinimumRate: z
                                          .string()
                                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'Minimum rate on which fee/charge is applicable(where it is expressed as an rate)',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'Range or amounts or rates for which the fee/charge applies',
                                      })
                                      .exactOptional(),
                                    FeeCategory: OBFeeCategory1CodeSchema,
                                    FeeChargeCap: z
                                      .array(
                                        z
                                          .object({
                                            CappingPeriod: OBPeriod1CodeSchema.exactOptional(),
                                            FeeCapAmount: OBAmount14Schema.exactOptional(),
                                            FeeCapOccurrence: Number1Schema.exactOptional(),
                                            FeeType: z
                                              .array(
                                                z
                                                  .enum([
                                                    'FEPF',
                                                    'FTOT',
                                                    'FYAF',
                                                    'FYAM',
                                                    'FYAQ',
                                                    'FYCP',
                                                    'FYDB',
                                                    'FYMI',
                                                    'FYXX',
                                                  ])
                                                  .meta({
                                                    description:
                                                      'Fee/charge type which is being capped',
                                                  }),
                                              )
                                              .min(1),
                                            MinMaxType: OBMinMaxType1CodeSchema,
                                            Notes: z
                                              .array(
                                                z
                                                  .string()
                                                  .min(1)
                                                  .max(2000)
                                                  .meta({
                                                    description:
                                                      'Free text for adding  extra details for fee charge cap',
                                                  }),
                                              )
                                              .exactOptional(),
                                            OtherFeeType: z
                                              .array(
                                                z
                                                  .object({
                                                    Code: OBCodeMnemonicSchema.exactOptional(),
                                                    Description: Description3Schema,
                                                    Name: Name4Schema,
                                                  })
                                                  .meta({
                                                    description:
                                                      'Other fee type code which is not available in the standard code set',
                                                  }),
                                              )
                                              .exactOptional(),
                                          })
                                          .meta({
                                            description:
                                              'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                                          }),
                                      )
                                      .exactOptional(),
                                    FeeRate: OBRate112Schema.exactOptional(),
                                    FeeRateType: OBInterestRateType1Code1Schema.exactOptional(),
                                    FeeType: OBFeeType1CodeSchema,
                                    NegotiableIndicator: z
                                      .boolean()
                                      .meta({
                                        description:
                                          'Fee/charge which is usually negotiable rather than a fixed amount',
                                      })
                                      .exactOptional(),
                                    Notes: z
                                      .array(
                                        z
                                          .string()
                                          .min(1)
                                          .max(2000)
                                          .meta({
                                            description:
                                              'Optional additional notes to supplement the fee/charge details.',
                                          }),
                                      )
                                      .exactOptional(),
                                    OtherApplicationFrequency:
                                      OBOtherCodeType16Schema.exactOptional(),
                                    OtherCalculationFrequency:
                                      OBOtherCodeType17Schema.exactOptional(),
                                    OtherFeeCategoryType: OBOtherCodeType10Schema.exactOptional(),
                                    OtherFeeRateType: OBOtherCodeType18Schema.exactOptional(),
                                    OtherFeeType: OBOtherFeeChargeDetailTypeSchema.exactOptional(),
                                  })
                                  .meta({ description: 'Other fees/charges details' }),
                              )
                              .min(1),
                            OtherTariffType: z
                              .object({
                                Code: OBCodeMnemonicSchema.exactOptional(),
                                Description: Description3Schema,
                                Name: Name4Schema,
                              })
                              .meta({
                                description: 'Other tariff type which is not in the standard list.',
                              })
                              .exactOptional(),
                            TariffName: z
                              .string()
                              .min(1)
                              .max(350)
                              .meta({ description: 'Name of the tariff' })
                              .exactOptional(),
                            TariffType: z
                              .enum(['TTEL', 'TTMX', 'TTOT'])
                              .meta({
                                description: 'TariffType which defines the fee and charges.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Contains details of fees and charges which are not associated with either Overdraft or features/benefits',
                          }),
                      )
                      .exactOptional(),
                    Overdraft: z
                      .object({
                        Notes: z
                          .array(
                            z
                              .string()
                              .min(1)
                              .max(2000)
                              .meta({ description: 'Associated Notes about the overdraft rates' }),
                          )
                          .exactOptional(),
                        OverdraftTierBandSet: z
                          .array(
                            z
                              .object({
                                AuthorisedIndicator: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'Indicates if the Overdraft is authorised (Y) or unauthorised (N)',
                                  })
                                  .exactOptional(),
                                BufferAmount: z
                                  .string()
                                  .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                  .meta({
                                    description:
                                      'When a customer exceeds their credit limit, a financial institution will not charge the customer unauthorised overdraft charges if they do not exceed by more than the buffer amount. Note: Authorised overdraft charges may still apply.',
                                  })
                                  .exactOptional(),
                                Identification: z
                                  .string()
                                  .min(1)
                                  .max(35)
                                  .meta({
                                    description:
                                      'Unique and unambiguous identification of a  Tier Band for a overdraft product.',
                                  })
                                  .exactOptional(),
                                Notes: z
                                  .array(
                                    z
                                      .string()
                                      .min(1)
                                      .max(2000)
                                      .meta({
                                        description:
                                          'Optional additional notes to supplement the overdraft Tier Band Set details',
                                      }),
                                  )
                                  .exactOptional(),
                                OverdraftFeesCharges: z
                                  .array(
                                    z
                                      .object({
                                        OverdraftFeeChargeCap: z
                                          .array(
                                            z
                                              .object({
                                                CappingPeriod: OBPeriod1CodeSchema.exactOptional(),
                                                FeeCapAmount: OBAmount10Schema.exactOptional(),
                                                FeeCapOccurrence: Number0Schema.exactOptional(),
                                                FeeType: z
                                                  .array(
                                                    z
                                                      .enum([
                                                        'FBAO',
                                                        'FBAR',
                                                        'FBEB',
                                                        'FBIT',
                                                        'FBOR',
                                                        'FBOS',
                                                        'FBSC',
                                                        'FBTO',
                                                        'FBUB',
                                                        'FBUT',
                                                        'FTOT',
                                                        'FTUT',
                                                      ])
                                                      .meta({
                                                        description:
                                                          'Fee/charge type which is being capped',
                                                      }),
                                                  )
                                                  .min(1),
                                                MinMaxType: OBMinMaxType1CodeSchema,
                                                Notes: z
                                                  .array(
                                                    z
                                                      .string()
                                                      .min(1)
                                                      .max(2000)
                                                      .meta({
                                                        description:
                                                          'Notes related to Overdraft fee charge cap',
                                                      }),
                                                  )
                                                  .exactOptional(),
                                                OtherFeeType: z
                                                  .array(
                                                    z
                                                      .object({
                                                        Code: OBCodeMnemonicSchema.exactOptional(),
                                                        Description: Description3Schema,
                                                        Name: Name4Schema,
                                                      })
                                                      .meta({
                                                        description:
                                                          'Other fee type code which is not available in the standard code set',
                                                      }),
                                                  )
                                                  .exactOptional(),
                                              })
                                              .meta({
                                                description:
                                                  'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                              }),
                                          )
                                          .exactOptional(),
                                        OverdraftFeeChargeDetail: z
                                          .array(
                                            z
                                              .object({
                                                ApplicationFrequency: OBFeeFrequency1Code0Schema,
                                                CalculationFrequency:
                                                  OBFeeFrequency1Code1Schema.exactOptional(),
                                                FeeAmount: OBAmount12Schema.exactOptional(),
                                                FeeRate: OBRate102Schema.exactOptional(),
                                                FeeRateType:
                                                  OBInterestRateType1Code0Schema.exactOptional(),
                                                FeeType: OBOverdraftFeeType1CodeSchema,
                                                IncrementalBorrowingAmount:
                                                  OBAmount11Schema.exactOptional(),
                                                NegotiableIndicator: z
                                                  .boolean()
                                                  .meta({
                                                    description:
                                                      'Indicates whether fee and charges are negotiable',
                                                  })
                                                  .exactOptional(),
                                                Notes: z
                                                  .array(
                                                    z
                                                      .string()
                                                      .min(1)
                                                      .max(2000)
                                                      .meta({
                                                        description:
                                                          'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                                      }),
                                                  )
                                                  .exactOptional(),
                                                OtherApplicationFrequency:
                                                  OBOtherCodeType11Schema.exactOptional(),
                                                OtherCalculationFrequency:
                                                  OBOtherCodeType12Schema.exactOptional(),
                                                OtherFeeRateType:
                                                  OBOtherCodeType14Schema.exactOptional(),
                                                OtherFeeType:
                                                  OBOtherCodeType13Schema.exactOptional(),
                                                OverdraftControlIndicator: z
                                                  .boolean()
                                                  .meta({
                                                    description:
                                                      "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                                  })
                                                  .exactOptional(),
                                                OverdraftFeeChargeCap: z
                                                  .array(
                                                    z
                                                      .object({
                                                        CappingPeriod:
                                                          OBPeriod1CodeSchema.exactOptional(),
                                                        FeeCapAmount:
                                                          OBAmount10Schema.exactOptional(),
                                                        FeeCapOccurrence:
                                                          Number0Schema.exactOptional(),
                                                        FeeType: z
                                                          .array(
                                                            z
                                                              .enum([
                                                                'FBAO',
                                                                'FBAR',
                                                                'FBEB',
                                                                'FBIT',
                                                                'FBOR',
                                                                'FBOS',
                                                                'FBSC',
                                                                'FBTO',
                                                                'FBUB',
                                                                'FBUT',
                                                                'FTOT',
                                                                'FTUT',
                                                              ])
                                                              .meta({
                                                                description:
                                                                  'Fee/charge type which is being capped',
                                                              }),
                                                          )
                                                          .min(1),
                                                        MinMaxType: OBMinMaxType1CodeSchema,
                                                        Notes: z
                                                          .array(
                                                            z
                                                              .string()
                                                              .min(1)
                                                              .max(2000)
                                                              .meta({
                                                                description:
                                                                  'Notes related to Overdraft fee charge cap',
                                                              }),
                                                          )
                                                          .exactOptional(),
                                                        OtherFeeType: z
                                                          .array(
                                                            z
                                                              .object({
                                                                Code: OBCodeMnemonicSchema.exactOptional(),
                                                                Description: Description3Schema,
                                                                Name: Name4Schema,
                                                              })
                                                              .meta({
                                                                description:
                                                                  'Other fee type code which is not available in the standard code set',
                                                              }),
                                                          )
                                                          .exactOptional(),
                                                      })
                                                      .meta({
                                                        description:
                                                          'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                                      }),
                                                  )
                                                  .exactOptional(),
                                              })
                                              .meta({
                                                description: 'Details about the fees/charges',
                                              }),
                                          )
                                          .min(1),
                                      })
                                      .meta({ description: 'Overdraft fees and charges details' }),
                                  )
                                  .exactOptional(),
                                OverdraftTierBand: z
                                  .array(
                                    z
                                      .object({
                                        AgreementLengthMax: z
                                          .int()
                                          .meta({
                                            description:
                                              'Specifies the maximum length of a band for a fixed overdraft agreement',
                                          })
                                          .exactOptional(),
                                        AgreementLengthMin: z
                                          .int()
                                          .meta({
                                            description:
                                              'Specifies the minimum length of a band for a fixed overdraft agreement',
                                          })
                                          .exactOptional(),
                                        AgreementPeriod: z
                                          .enum([
                                            'PACT',
                                            'PDAY',
                                            'PHYR',
                                            'PMTH',
                                            'PQTR',
                                            'PWEK',
                                            'PYER',
                                          ])
                                          .meta({
                                            description:
                                              'Specifies the period of a fixed length overdraft agreement',
                                          })
                                          .exactOptional(),
                                        BankGuaranteedIndicator: z
                                          .boolean()
                                          .meta({
                                            description:
                                              'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it�s part of a government scheme, or whether the rate may vary dependent on the applicant�s circumstances.',
                                          })
                                          .exactOptional(),
                                        EAR: z
                                          .string()
                                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'EAR means Effective Annual Rate and/or Equivalent Annual Rate (frequently\nused interchangeably), being the actual annual interest rate of an Overdraft.',
                                          })
                                          .exactOptional(),
                                        Identification: z
                                          .string()
                                          .min(1)
                                          .max(35)
                                          .meta({
                                            description:
                                              'Unique and unambiguous identification of a  Tier Band for a overdraft.',
                                          })
                                          .exactOptional(),
                                        Notes: z
                                          .array(
                                            z
                                              .string()
                                              .min(1)
                                              .max(2000)
                                              .meta({
                                                description:
                                                  'Optional additional notes to supplement the Tier/band details',
                                              }),
                                          )
                                          .exactOptional(),
                                        OverdraftFeesCharges: z
                                          .array(
                                            z
                                              .object({
                                                OverdraftFeeChargeCap: z
                                                  .array(
                                                    z
                                                      .object({
                                                        CappingPeriod:
                                                          OBPeriod1CodeSchema.exactOptional(),
                                                        FeeCapAmount:
                                                          OBAmount10Schema.exactOptional(),
                                                        FeeCapOccurrence:
                                                          Number0Schema.exactOptional(),
                                                        FeeType: z
                                                          .array(
                                                            z
                                                              .enum([
                                                                'FBAO',
                                                                'FBAR',
                                                                'FBEB',
                                                                'FBIT',
                                                                'FBOR',
                                                                'FBOS',
                                                                'FBSC',
                                                                'FBTO',
                                                                'FBUB',
                                                                'FBUT',
                                                                'FTOT',
                                                                'FTUT',
                                                              ])
                                                              .meta({
                                                                description:
                                                                  'Fee/charge type which is being capped',
                                                              }),
                                                          )
                                                          .min(1),
                                                        MinMaxType: OBMinMaxType1CodeSchema,
                                                        Notes: z
                                                          .array(
                                                            z
                                                              .string()
                                                              .min(1)
                                                              .max(2000)
                                                              .meta({
                                                                description:
                                                                  'Notes related to Overdraft fee charge cap',
                                                              }),
                                                          )
                                                          .exactOptional(),
                                                        OtherFeeType: z
                                                          .array(
                                                            z
                                                              .object({
                                                                Code: OBCodeMnemonicSchema.exactOptional(),
                                                                Description: Description3Schema,
                                                                Name: Name4Schema,
                                                              })
                                                              .meta({
                                                                description:
                                                                  'Other fee type code which is not available in the standard code set',
                                                              }),
                                                          )
                                                          .exactOptional(),
                                                      })
                                                      .meta({
                                                        description:
                                                          'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                                      }),
                                                  )
                                                  .exactOptional(),
                                                OverdraftFeeChargeDetail: z
                                                  .array(
                                                    z
                                                      .object({
                                                        ApplicationFrequency:
                                                          OBFeeFrequency1Code0Schema,
                                                        CalculationFrequency:
                                                          OBFeeFrequency1Code1Schema.exactOptional(),
                                                        FeeAmount: OBAmount12Schema.exactOptional(),
                                                        FeeRate: OBRate102Schema.exactOptional(),
                                                        FeeRateType:
                                                          OBInterestRateType1Code0Schema.exactOptional(),
                                                        FeeType: OBOverdraftFeeType1CodeSchema,
                                                        IncrementalBorrowingAmount:
                                                          OBAmount11Schema.exactOptional(),
                                                        NegotiableIndicator: z
                                                          .boolean()
                                                          .meta({
                                                            description:
                                                              'Indicates whether fee and charges are negotiable',
                                                          })
                                                          .exactOptional(),
                                                        Notes: z
                                                          .array(
                                                            z
                                                              .string()
                                                              .min(1)
                                                              .max(2000)
                                                              .meta({
                                                                description:
                                                                  'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                                              }),
                                                          )
                                                          .exactOptional(),
                                                        OtherApplicationFrequency:
                                                          OBOtherCodeType11Schema.exactOptional(),
                                                        OtherCalculationFrequency:
                                                          OBOtherCodeType12Schema.exactOptional(),
                                                        OtherFeeRateType:
                                                          OBOtherCodeType14Schema.exactOptional(),
                                                        OtherFeeType:
                                                          OBOtherCodeType13Schema.exactOptional(),
                                                        OverdraftControlIndicator: z
                                                          .boolean()
                                                          .meta({
                                                            description:
                                                              "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                                          })
                                                          .exactOptional(),
                                                        OverdraftFeeChargeCap: z
                                                          .array(
                                                            z
                                                              .object({
                                                                CappingPeriod:
                                                                  OBPeriod1CodeSchema.exactOptional(),
                                                                FeeCapAmount:
                                                                  OBAmount10Schema.exactOptional(),
                                                                FeeCapOccurrence:
                                                                  Number0Schema.exactOptional(),
                                                                FeeType: z
                                                                  .array(
                                                                    z
                                                                      .enum([
                                                                        'FBAO',
                                                                        'FBAR',
                                                                        'FBEB',
                                                                        'FBIT',
                                                                        'FBOR',
                                                                        'FBOS',
                                                                        'FBSC',
                                                                        'FBTO',
                                                                        'FBUB',
                                                                        'FBUT',
                                                                        'FTOT',
                                                                        'FTUT',
                                                                      ])
                                                                      .meta({
                                                                        description:
                                                                          'Fee/charge type which is being capped',
                                                                      }),
                                                                  )
                                                                  .min(1),
                                                                MinMaxType: OBMinMaxType1CodeSchema,
                                                                Notes: z
                                                                  .array(
                                                                    z
                                                                      .string()
                                                                      .min(1)
                                                                      .max(2000)
                                                                      .meta({
                                                                        description:
                                                                          'Notes related to Overdraft fee charge cap',
                                                                      }),
                                                                  )
                                                                  .exactOptional(),
                                                                OtherFeeType: z
                                                                  .array(
                                                                    z
                                                                      .object({
                                                                        Code: OBCodeMnemonicSchema.exactOptional(),
                                                                        Description:
                                                                          Description3Schema,
                                                                        Name: Name4Schema,
                                                                      })
                                                                      .meta({
                                                                        description:
                                                                          'Other fee type code which is not available in the standard code set',
                                                                      }),
                                                                  )
                                                                  .exactOptional(),
                                                              })
                                                              .meta({
                                                                description:
                                                                  'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                                              }),
                                                          )
                                                          .exactOptional(),
                                                      })
                                                      .meta({
                                                        description:
                                                          'Details about the fees/charges',
                                                      }),
                                                  )
                                                  .min(1),
                                              })
                                              .meta({ description: 'Overdraft fees and charges' }),
                                          )
                                          .exactOptional(),
                                        OverdraftInterestChargingCoverage: z
                                          .enum(['INBA', 'INTI', 'INWH'])
                                          .meta({
                                            description:
                                              'Refers to which interest rate is applied when interests are tiered. For example, if an overdraft balance is �2k and the interest tiers are:- 0-�500 0.1%, 500-1000 0.2%, 1000-10000 0.5%, then the applicable interest rate could either be 0.5% of the entire balance (since the account balance sits in the top interest tier) or (0.1%*500)+(0.2%*500)+(0.5%*1000). In the 1st situation, we say the interest is applied to the �Whole� of the account balance,  and in the 2nd that it is �Tiered�.',
                                          })
                                          .exactOptional(),
                                        TierValueMax: z
                                          .string()
                                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description: 'Maximum value of Overdraft Tier/Band',
                                          })
                                          .exactOptional(),
                                        TierValueMin: z
                                          .string()
                                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description: 'Minimum value of Overdraft Tier/Band',
                                          }),
                                      })
                                      .meta({
                                        description:
                                          'Provides overdraft details for a specific tier or band',
                                      }),
                                  )
                                  .min(1),
                                OverdraftType: z
                                  .enum(['OVCO', 'OVOD', 'OVOT'])
                                  .meta({
                                    description:
                                      "An overdraft can either be 'committed' which means that the facility cannot be withdrawn without reasonable notification before it's agreed end date, or 'on demand' which means that the financial institution can demand repayment at any point in time.",
                                  })
                                  .exactOptional(),
                                TierBandMethod: z
                                  .enum(['INBA', 'INTI', 'INWH'])
                                  .meta({
                                    description:
                                      "The methodology of how overdraft is charged. It can be:\n'Whole'  Where the same charge/rate is applied to the entirety of the overdraft balance (where charges are applicable). \n'Tiered' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount tiers defined by the lending financial organisation\n'Banded' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount bands defined by a government organisation.",
                                  }),
                              })
                              .meta({ description: 'Tier band set details' }),
                          )
                          .min(1),
                      })
                      .meta({ description: 'Borrowing details' })
                      .exactOptional(),
                    ProductDetails: z
                      .object({
                        FeeFreeLength: z
                          .int()
                          .meta({ description: 'The length/duration of the fee free period' })
                          .exactOptional(),
                        FeeFreeLengthPeriod: z
                          .enum(['PACT', 'PDAY', 'PHYR', 'PMTH', 'PQTR', 'PWEK', 'PYER'])
                          .meta({
                            description:
                              'The unit of period (days, weeks, months etc.) of the promotional length',
                          })
                          .exactOptional(),
                        MonthlyMaximumCharge: z
                          .string()
                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .meta({
                            description:
                              'The maximum relevant charges that could accrue as defined fully in Part 7 of the CMA order',
                          })
                          .exactOptional(),
                        Notes: z
                          .array(
                            z
                              .string()
                              .min(1)
                              .max(2000)
                              .meta({
                                description:
                                  'Optional additional notes to supplement the Core product details',
                              }),
                          )
                          .exactOptional(),
                        OtherSegment: OBOtherCodeType10Schema.exactOptional(),
                        Segment: z
                          .array(
                            z
                              .enum([
                                'GEAS',
                                'GEBA',
                                'GEBR',
                                'GEBU',
                                'GECI',
                                'GECS',
                                'GEFB',
                                'GEFG',
                                'GEG',
                                'GEGR',
                                'GEGS',
                                'GEOT',
                                'GEOV',
                                'GEPA',
                                'GEPR',
                                'GERE',
                                'GEST',
                                'GEYA',
                                'GEYO',
                                'PSCA',
                                'PSES',
                                'PSNC',
                                'PSNP',
                                'PSRG',
                                'PSSS',
                                'PSST',
                                'PSSW',
                              ])
                              .meta({
                                description:
                                  'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd ',
                              }),
                          )
                          .exactOptional(),
                      })
                      .exactOptional(),
                    Repayment: z
                      .object({
                        AmountType: z
                          .enum(['RABD', 'RABL', 'RACI', 'RAFC', 'RAIO', 'RALT', 'USOT'])
                          .meta({
                            description:
                              'The repayment is for paying just the interest only or both interest and capital or bullet amount or balance to date etc',
                          })
                          .exactOptional(),
                        Notes: z
                          .array(
                            z
                              .string()
                              .min(1)
                              .max(2000)
                              .meta({
                                description:
                                  'Optional additional notes to supplement the Repayment',
                              }),
                          )
                          .exactOptional(),
                        OtherAmountType: z
                          .object({
                            Code: OBCodeMnemonicSchema.exactOptional(),
                            Description: Description3Schema,
                            Name: Name4Schema,
                          })
                          .meta({
                            description: 'Other amount type which is not in the standard code list',
                          })
                          .exactOptional(),
                        OtherRepaymentFrequency: z
                          .object({
                            Code: OBCodeMnemonicSchema.exactOptional(),
                            Description: Description3Schema,
                            Name: Name4Schema,
                          })
                          .meta({
                            description:
                              'Other repayment frequency which is not in the standard code list',
                          })
                          .exactOptional(),
                        OtherRepaymentType: z
                          .object({
                            Code: OBCodeMnemonicSchema.exactOptional(),
                            Description: Description3Schema,
                            Name: Name4Schema,
                          })
                          .meta({
                            description:
                              'Other repayment type which is not in the standard code list',
                          })
                          .exactOptional(),
                        RepaymentFeeCharges: z
                          .object({
                            RepaymentFeeChargeCap: z
                              .array(
                                z
                                  .object({
                                    CappingPeriod: OBPeriod1CodeSchema.exactOptional(),
                                    FeeCapAmount: OBAmount14Schema.exactOptional(),
                                    FeeCapOccurrence: Number1Schema.exactOptional(),
                                    FeeType: z
                                      .array(
                                        z
                                          .enum([
                                            'FEPF',
                                            'FTOT',
                                            'FYAF',
                                            'FYAM',
                                            'FYAQ',
                                            'FYCP',
                                            'FYDB',
                                            'FYMI',
                                            'FYXX',
                                          ])
                                          .meta({
                                            description: 'Fee/charge type which is being capped',
                                          }),
                                      )
                                      .min(1),
                                    MinMaxType: OBMinMaxType1CodeSchema,
                                    Notes: z
                                      .array(
                                        z
                                          .string()
                                          .min(1)
                                          .max(2000)
                                          .meta({
                                            description:
                                              'Free text for adding  extra details for fee charge cap',
                                          }),
                                      )
                                      .exactOptional(),
                                    OtherFeeType: z
                                      .array(
                                        z
                                          .object({
                                            Code: OBCodeMnemonicSchema.exactOptional(),
                                            Description: Description3Schema,
                                            Name: Name4Schema,
                                          })
                                          .meta({
                                            description:
                                              'Other fee type code which is not available in the standard code set',
                                          }),
                                      )
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description:
                                      'RepaymentFeeChargeCap sets daily, weekly, monthly, yearly limits on the fees that are charged',
                                  }),
                              )
                              .exactOptional(),
                            RepaymentFeeChargeDetail: z
                              .array(
                                z
                                  .object({
                                    ApplicationFrequency: OBFeeFrequency1Code2Schema,
                                    CalculationFrequency: OBFeeFrequency1Code3Schema,
                                    FeeAmount: OBAmount13Schema.exactOptional(),
                                    FeeRate: OBRate112Schema.exactOptional(),
                                    FeeRateType: OBInterestRateType1Code1Schema.exactOptional(),
                                    FeeType: OBFeeType1CodeSchema,
                                    NegotiableIndicator: z
                                      .boolean()
                                      .meta({
                                        description:
                                          'Fee/charge which is usually negotiable rather than a fixed amount',
                                      })
                                      .exactOptional(),
                                    Notes: z
                                      .array(
                                        z
                                          .string()
                                          .min(1)
                                          .max(2000)
                                          .meta({
                                            description:
                                              'Optional additional notes to supplement the fee/charge details.',
                                          }),
                                      )
                                      .exactOptional(),
                                    OtherApplicationFrequency:
                                      OBOtherCodeType16Schema.exactOptional(),
                                    OtherCalculationFrequency:
                                      OBOtherCodeType17Schema.exactOptional(),
                                    OtherFeeRateType: OBOtherCodeType18Schema.exactOptional(),
                                    OtherFeeType: OBOtherFeeChargeDetailTypeSchema.exactOptional(),
                                  })
                                  .meta({
                                    description:
                                      'Details about specific fees/charges that are applied for repayment',
                                  }),
                              )
                              .min(1),
                          })
                          .meta({
                            description:
                              'Applicable fee/charges for repayment such as prepayment, full early repayment or non repayment.',
                          })
                          .exactOptional(),
                        RepaymentFrequency: z
                          .enum([
                            'SMDA',
                            'SMFL',
                            'SMFO',
                            'SMHY',
                            'SMMO',
                            'SMOT',
                            'SMQU',
                            'SMWE',
                            'SMYE',
                          ])
                          .meta({ description: 'Repayment frequency' })
                          .exactOptional(),
                        RepaymentHoliday: z
                          .array(
                            z
                              .object({
                                MaxHolidayLength: z
                                  .int()
                                  .meta({
                                    description:
                                      'The maximum length/duration of a Repayment Holiday',
                                  })
                                  .exactOptional(),
                                MaxHolidayPeriod: z
                                  .enum(['PACT', 'PDAY', 'PHYR', 'PMTH', 'PQTR', 'PWEK', 'PYER'])
                                  .meta({
                                    description:
                                      'The unit of period (days, weeks, months etc.) of the repayment holiday',
                                  })
                                  .exactOptional(),
                                Notes: z
                                  .array(
                                    z
                                      .string()
                                      .min(1)
                                      .max(2000)
                                      .meta({
                                        description:
                                          'Free text for adding details for repayment holiday',
                                      }),
                                  )
                                  .exactOptional(),
                              })
                              .meta({ description: 'Details of capital repayment holiday if any' }),
                          )
                          .exactOptional(),
                        RepaymentType: z
                          .enum([
                            'USBA',
                            'USBU',
                            'USCI',
                            'USCS',
                            'USER',
                            'USFA',
                            'USFB',
                            'USFI',
                            'USIO',
                            'USOT',
                            'USPF',
                            'USRW',
                            'USSL',
                          ])
                          .meta({ description: 'Repayment type' })
                          .exactOptional(),
                      })
                      .meta({ description: 'Repayment details of the Loan product' })
                      .exactOptional(),
                    SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
                  })
                  .meta({ description: 'Other product type details associated with the account.' })
                  .exactOptional(),
                PCA: OBPCAData1Schema.exactOptional(),
                ProductId: z
                  .string()
                  .min(1)
                  .max(40)
                  .meta({
                    description:
                      'The unique ID that has been internally assigned by the financial institution to each of the current account banking products they market to their retail and/or small to medium enterprise (SME) customers.',
                  })
                  .exactOptional(),
                ProductName: z
                  .string()
                  .min(1)
                  .max(350)
                  .meta({
                    description:
                      'The name of the Product used for marketing purposes from a customer perspective. I.e. what the customer would recognise.',
                  })
                  .exactOptional(),
                ProductType: z
                  .enum([
                    'BusinessCurrentAccount',
                    'CommercialCreditCard',
                    'Other',
                    'PersonalCurrentAccount',
                    'SMELoan',
                  ])
                  .meta({
                    description:
                      'Product type : Personal Current Account, Business Current Account',
                  }),
                SecondaryProductId: z
                  .string()
                  .min(1)
                  .max(70)
                  .meta({
                    description:
                      'Any secondary Identification which  supports Product Identifier to uniquely identify the current account banking products.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Product details associated with the Account' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Aligning with the read write specs structure.' }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({
    description: 'Product details of Other Product which is not avaiable in the standard list',
  })
  .meta({ ref: 'OBReadProduct2' })

export type OBReadProduct2 = z.infer<typeof OBReadProduct2Schema>

export const ScheduledPaymentDateTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'The date on which the scheduled payment will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  })
  .meta({ ref: 'ScheduledPaymentDateTime' })

export type ScheduledPaymentDateTime = z.infer<typeof ScheduledPaymentDateTimeSchema>

export const ScheduledPaymentIdSchema = z
  .string()
  .min(1)
  .max(40)
  .meta({
    description:
      'A unique and immutable identifier used to identify the scheduled payment resource. This identifier has no meaning to the account owner.',
  })
  .meta({ ref: 'ScheduledPaymentId' })

export type ScheduledPaymentId = z.infer<typeof ScheduledPaymentIdSchema>

export const OBScheduledPayment3Schema = z
  .strictObject({
    AccountId: AccountIdSchema,
    CreditorAccount: OBCashAccount51Schema.exactOptional(),
    CreditorAgent: OBBranchAndFinancialInstitutionIdentification51Schema.exactOptional(),
    DebtorReference: DebtorReferenceSchema.exactOptional(),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmount1Schema,
    Reference: ReferenceSchema.exactOptional(),
    ScheduledPaymentDateTime: ScheduledPaymentDateTimeSchema,
    ScheduledPaymentId: ScheduledPaymentIdSchema.exactOptional(),
    ScheduledType: OBExternalScheduleType1CodeSchema,
  })
  .meta({ ref: 'OBScheduledPayment3' })

export type OBScheduledPayment3 = z.infer<typeof OBScheduledPayment3Schema>

export const OBReadScheduledPayment3Schema = z
  .strictObject({
    Data: z.object({ ScheduledPayment: z.array(OBScheduledPayment3Schema).exactOptional() }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBReadScheduledPayment3' })

export type OBReadScheduledPayment3 = z.infer<typeof OBReadScheduledPayment3Schema>

export const StandingOrderIdSchema = z
  .string()
  .min(1)
  .max(40)
  .meta({
    description:
      'A unique and immutable identifier used to identify the standing order resource. This identifier has no meaning to the account owner.',
  })
  .meta({ ref: 'StandingOrderId' })

export type StandingOrderId = z.infer<typeof StandingOrderIdSchema>

export const OBStandingOrder6Schema = z
  .strictObject({
    AccountId: AccountIdSchema,
    CreditorAccount: OBCashAccount51Schema.exactOptional(),
    CreditorAgent: OBBranchAndFinancialInstitutionIdentification51Schema.exactOptional(),
    FinalPaymentAmount: OBActiveOrHistoricCurrencyAndAmount4Schema.exactOptional(),
    FinalPaymentDateTime: FinalPaymentDateTimeSchema.exactOptional(),
    FirstPaymentAmount: OBActiveOrHistoricCurrencyAndAmount2Schema.exactOptional(),
    FirstPaymentDateTime: FirstPaymentDateTimeSchema.exactOptional(),
    Frequency: Frequency1Schema,
    LastPaymentAmount: OBActiveOrHistoricCurrencyAndAmount11Schema.exactOptional(),
    LastPaymentDateTime: LastPaymentDateTimeSchema.exactOptional(),
    NextPaymentAmount: OBActiveOrHistoricCurrencyAndAmount3Schema.exactOptional(),
    NextPaymentDateTime: NextPaymentDateTimeSchema.exactOptional(),
    NumberOfPayments: NumberOfPaymentsSchema.exactOptional(),
    Reference: ReferenceSchema.exactOptional(),
    StandingOrderId: StandingOrderIdSchema.exactOptional(),
    StandingOrderStatusCode: OBExternalStandingOrderStatus1CodeSchema.exactOptional(),
    SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
  })
  .meta({ ref: 'OBStandingOrder6' })

export type OBStandingOrder6 = z.infer<typeof OBStandingOrder6Schema>

export const OBReadStandingOrder6Schema = z
  .strictObject({
    Data: z.object({ StandingOrder: z.array(OBStandingOrder6Schema).exactOptional() }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBReadStandingOrder6' })

export type OBReadStandingOrder6 = z.infer<typeof OBReadStandingOrder6Schema>

export const OBReadStatement2Schema = z
  .strictObject({
    Data: OBReadDataStatement2Schema,
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBReadStatement2' })

export type OBReadStatement2 = z.infer<typeof OBReadStatement2Schema>

export const OBReadTransaction6Schema = z
  .strictObject({
    Data: OBReadDataTransaction6Schema,
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBReadTransaction6' })

export type OBReadTransaction6 = z.infer<typeof OBReadTransaction6Schema>

export const OBScheduledPayment3BasicSchema = z
  .strictObject({
    AccountId: AccountIdSchema,
    DebtorReference: DebtorReferenceSchema.exactOptional(),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmount1Schema,
    Reference: ReferenceSchema.exactOptional(),
    ScheduledPaymentDateTime: ScheduledPaymentDateTimeSchema,
    ScheduledPaymentId: ScheduledPaymentIdSchema.exactOptional(),
    ScheduledType: OBExternalScheduleType1CodeSchema,
  })
  .meta({ ref: 'OBScheduledPayment3Basic' })

export type OBScheduledPayment3Basic = z.infer<typeof OBScheduledPayment3BasicSchema>

export const OBScheduledPayment3DetailSchema = z
  .strictObject({
    AccountId: AccountIdSchema,
    CreditorAccount: OBCashAccount51Schema,
    CreditorAgent: OBBranchAndFinancialInstitutionIdentification51Schema.exactOptional(),
    DebtorReference: DebtorReferenceSchema.exactOptional(),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmount1Schema,
    Reference: ReferenceSchema.exactOptional(),
    ScheduledPaymentDateTime: ScheduledPaymentDateTimeSchema,
    ScheduledPaymentId: ScheduledPaymentIdSchema.exactOptional(),
    ScheduledType: OBExternalScheduleType1CodeSchema,
  })
  .meta({ ref: 'OBScheduledPayment3Detail' })

export type OBScheduledPayment3Detail = z.infer<typeof OBScheduledPayment3DetailSchema>

export const OBStandingOrder6BasicSchema = z
  .strictObject({
    AccountId: AccountIdSchema,
    FinalPaymentAmount: OBActiveOrHistoricCurrencyAndAmount4Schema.exactOptional(),
    FinalPaymentDateTime: FinalPaymentDateTimeSchema.exactOptional(),
    FirstPaymentAmount: OBActiveOrHistoricCurrencyAndAmount2Schema.exactOptional(),
    FirstPaymentDateTime: FirstPaymentDateTimeSchema.exactOptional(),
    Frequency: Frequency1Schema,
    LastPaymentAmount: OBActiveOrHistoricCurrencyAndAmount11Schema.exactOptional(),
    LastPaymentDateTime: LastPaymentDateTimeSchema.exactOptional(),
    NextPaymentAmount: OBActiveOrHistoricCurrencyAndAmount3Schema.exactOptional(),
    NextPaymentDateTime: NextPaymentDateTimeSchema.exactOptional(),
    NumberOfPayments: NumberOfPaymentsSchema.exactOptional(),
    Reference: ReferenceSchema.exactOptional(),
    StandingOrderId: StandingOrderIdSchema.exactOptional(),
    StandingOrderStatusCode: OBExternalStandingOrderStatus1CodeSchema.exactOptional(),
    SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
  })
  .meta({ ref: 'OBStandingOrder6Basic' })

export type OBStandingOrder6Basic = z.infer<typeof OBStandingOrder6BasicSchema>

export const OBStandingOrder6DetailSchema = z
  .strictObject({
    AccountId: AccountIdSchema,
    CreditorAccount: OBCashAccount51Schema,
    CreditorAgent: OBBranchAndFinancialInstitutionIdentification51Schema.exactOptional(),
    FinalPaymentAmount: OBActiveOrHistoricCurrencyAndAmount4Schema.exactOptional(),
    FinalPaymentDateTime: FinalPaymentDateTimeSchema.exactOptional(),
    FirstPaymentAmount: OBActiveOrHistoricCurrencyAndAmount2Schema.exactOptional(),
    FirstPaymentDateTime: FirstPaymentDateTimeSchema.exactOptional(),
    Frequency: Frequency1Schema,
    LastPaymentAmount: OBActiveOrHistoricCurrencyAndAmount11Schema.exactOptional(),
    LastPaymentDateTime: LastPaymentDateTimeSchema.exactOptional(),
    NextPaymentAmount: OBActiveOrHistoricCurrencyAndAmount3Schema.exactOptional(),
    NextPaymentDateTime: NextPaymentDateTimeSchema.exactOptional(),
    NumberOfPayments: NumberOfPaymentsSchema.exactOptional(),
    Reference: ReferenceSchema.exactOptional(),
    StandingOrderId: StandingOrderIdSchema.exactOptional(),
    StandingOrderStatusCode: OBExternalStandingOrderStatus1CodeSchema.exactOptional(),
    SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
  })
  .meta({ ref: 'OBStandingOrder6Detail' })

export type OBStandingOrder6Detail = z.infer<typeof OBStandingOrder6DetailSchema>

export const OBStatement2BasicSchema = z
  .strictObject({
    AccountId: AccountIdSchema,
    CreationDateTime: CreationDateTimeSchema,
    EndDateTime: EndDateTimeSchema,
    StartDateTime: StartDateTimeSchema,
    StatementBenefit: z
      .array(
        z
          .object({
            Amount: OBActiveOrHistoricCurrencyAndAmount5Schema,
            Type: OBExternalStatementBenefitType1CodeSchema,
          })
          .meta({
            description:
              'Set of elements used to provide details of a benefit or reward amount for the statement resource.',
          }),
      )
      .exactOptional(),
    StatementDateTime: z
      .array(
        z
          .object({ DateTime: DateTimeSchema, Type: OBExternalStatementDateTimeType1CodeSchema })
          .meta({
            description:
              'Set of elements used to provide details of a generic date time for the statement resource.',
          }),
      )
      .exactOptional(),
    StatementDescription: z
      .array(
        z
          .string()
          .min(1)
          .max(500)
          .meta({
            description: 'Other descriptions that may be available for the statement resource.',
          }),
      )
      .exactOptional(),
    StatementFee: z
      .array(
        z
          .object({
            Amount: OBActiveOrHistoricCurrencyAndAmount6Schema,
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Description: Description1Schema.exactOptional(),
            Frequency: OBExternalStatementFeeFrequency1CodeSchema.exactOptional(),
            Rate: OBRate10Schema.exactOptional(),
            RateType: OBExternalStatementFeeRateType1CodeSchema.exactOptional(),
            Type: OBExternalStatementFeeType1CodeSchema,
          })
          .meta({
            description:
              'Set of elements used to provide details of a fee for the statement resource.',
          }),
      )
      .exactOptional(),
    StatementId: StatementIdSchema.exactOptional(),
    StatementInterest: z
      .array(
        z
          .object({
            Amount: OBActiveOrHistoricCurrencyAndAmount7Schema,
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Description: Description2Schema.exactOptional(),
            Frequency: OBExternalStatementInterestFrequency1CodeSchema.exactOptional(),
            Rate: OBRate11Schema.exactOptional(),
            RateType: OBExternalStatementInterestRateType1CodeSchema.exactOptional(),
            Type: OBExternalStatementInterestType1CodeSchema,
          })
          .meta({
            description:
              'Set of elements used to provide details of a generic interest amount related to the statement resource.',
          }),
      )
      .exactOptional(),
    StatementRate: z
      .array(
        z
          .object({ Rate: RateSchema, Type: OBExternalStatementRateType1CodeSchema })
          .meta({
            description:
              'Set of elements used to provide details of a generic rate related to the statement resource.',
          }),
      )
      .exactOptional(),
    StatementReference: StatementReferenceSchema.exactOptional(),
    StatementValue: z
      .array(
        z
          .object({ Type: OBExternalStatementValueType1CodeSchema, Value: ValueSchema })
          .meta({
            description:
              'Set of elements used to provide details of a generic number value related to the statement resource.',
          }),
      )
      .exactOptional(),
    Type: OBExternalStatementType1CodeSchema,
  })
  .meta({ description: 'Provides further details on a statement resource.' })
  .meta({ ref: 'OBStatement2Basic' })

export type OBStatement2Basic = z.infer<typeof OBStatement2BasicSchema>

export const OBStatement2DetailSchema = z
  .strictObject({
    AccountId: AccountIdSchema,
    CreationDateTime: CreationDateTimeSchema,
    EndDateTime: EndDateTimeSchema,
    StartDateTime: StartDateTimeSchema,
    StatementAmount: z
      .array(
        z
          .object({
            Amount: OBActiveOrHistoricCurrencyAndAmount8Schema,
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Type: OBExternalStatementAmountType1CodeSchema,
          })
          .meta({
            description:
              'Set of elements used to provide details of a generic amount for the statement resource.',
          }),
      )
      .exactOptional(),
    StatementBenefit: z
      .array(
        z
          .object({
            Amount: OBActiveOrHistoricCurrencyAndAmount5Schema,
            Type: OBExternalStatementBenefitType1CodeSchema,
          })
          .meta({
            description:
              'Set of elements used to provide details of a benefit or reward amount for the statement resource.',
          }),
      )
      .exactOptional(),
    StatementDateTime: z
      .array(
        z
          .object({ DateTime: DateTimeSchema, Type: OBExternalStatementDateTimeType1CodeSchema })
          .meta({
            description:
              'Set of elements used to provide details of a generic date time for the statement resource.',
          }),
      )
      .exactOptional(),
    StatementDescription: z
      .array(
        z
          .string()
          .min(1)
          .max(500)
          .meta({
            description: 'Other descriptions that may be available for the statement resource.',
          }),
      )
      .exactOptional(),
    StatementFee: z
      .array(
        z
          .object({
            Amount: OBActiveOrHistoricCurrencyAndAmount6Schema,
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Description: Description1Schema.exactOptional(),
            Frequency: OBExternalStatementFeeFrequency1CodeSchema.exactOptional(),
            Rate: OBRate10Schema.exactOptional(),
            RateType: OBExternalStatementFeeRateType1CodeSchema.exactOptional(),
            Type: OBExternalStatementFeeType1CodeSchema,
          })
          .meta({
            description:
              'Set of elements used to provide details of a fee for the statement resource.',
          }),
      )
      .exactOptional(),
    StatementId: StatementIdSchema.exactOptional(),
    StatementInterest: z
      .array(
        z
          .object({
            Amount: OBActiveOrHistoricCurrencyAndAmount7Schema,
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Description: Description2Schema.exactOptional(),
            Frequency: OBExternalStatementInterestFrequency1CodeSchema.exactOptional(),
            Rate: OBRate11Schema.exactOptional(),
            RateType: OBExternalStatementInterestRateType1CodeSchema.exactOptional(),
            Type: OBExternalStatementInterestType1CodeSchema,
          })
          .meta({
            description:
              'Set of elements used to provide details of a generic interest amount related to the statement resource.',
          }),
      )
      .exactOptional(),
    StatementRate: z
      .array(
        z
          .object({ Rate: RateSchema, Type: OBExternalStatementRateType1CodeSchema })
          .meta({
            description:
              'Set of elements used to provide details of a generic rate related to the statement resource.',
          }),
      )
      .exactOptional(),
    StatementReference: StatementReferenceSchema.exactOptional(),
    StatementValue: z
      .array(
        z
          .object({ Type: OBExternalStatementValueType1CodeSchema, Value: ValueSchema })
          .meta({
            description:
              'Set of elements used to provide details of a generic number value related to the statement resource.',
          }),
      )
      .exactOptional(),
    Type: OBExternalStatementType1CodeSchema,
  })
  .meta({ description: 'Provides further details on a statement resource.' })
  .meta({ ref: 'OBStatement2Detail' })

export type OBStatement2Detail = z.infer<typeof OBStatement2DetailSchema>

export const OBTransaction6BasicSchema = z
  .strictObject({
    AccountId: AccountIdSchema,
    AddressLine: AddressLineSchema.exactOptional(),
    Amount: OBActiveOrHistoricCurrencyAndAmount9Schema,
    BankTransactionCode: OBBankTransactionCodeStructure1Schema.exactOptional(),
    BookingDateTime: BookingDateTimeSchema,
    CardInstrument: OBTransactionCardInstrument1Schema.exactOptional(),
    ChargeAmount: OBActiveOrHistoricCurrencyAndAmount10Schema.exactOptional(),
    CreditDebitIndicator: OBCreditDebitCode1Schema,
    CurrencyExchange: OBCurrencyExchange5Schema.exactOptional(),
    ProprietaryBankTransactionCode: ProprietaryBankTransactionCodeStructure1Schema.exactOptional(),
    StatementReference: z.array(StatementReferenceSchema).exactOptional(),
    Status: OBEntryStatus1CodeSchema,
    SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
    TransactionId: TransactionIdSchema.exactOptional(),
    TransactionMutability: OBTransactionMutability1CodeSchema.exactOptional(),
    TransactionReference: TransactionReferenceSchema.exactOptional(),
    ValueDateTime: ValueDateTimeSchema.exactOptional(),
  })
  .meta({ description: 'Provides further details on an entry in the report.' })
  .meta({ ref: 'OBTransaction6Basic' })

export type OBTransaction6Basic = z.infer<typeof OBTransaction6BasicSchema>

export const OBTransaction6DetailSchema = z
  .strictObject({
    AccountId: AccountIdSchema,
    AddressLine: AddressLineSchema.exactOptional(),
    Amount: OBActiveOrHistoricCurrencyAndAmount9Schema,
    Balance: OBTransactionCashBalanceSchema.exactOptional(),
    BankTransactionCode: OBBankTransactionCodeStructure1Schema.exactOptional(),
    BookingDateTime: BookingDateTimeSchema,
    CardInstrument: OBTransactionCardInstrument1Schema.exactOptional(),
    ChargeAmount: OBActiveOrHistoricCurrencyAndAmount10Schema.exactOptional(),
    CreditDebitIndicator: OBCreditDebitCode1Schema,
    CreditorAccount: OBCashAccount60Schema.exactOptional(),
    CreditorAgent: OBBranchAndFinancialInstitutionIdentification61Schema.exactOptional(),
    CurrencyExchange: OBCurrencyExchange5Schema.exactOptional(),
    DebtorAccount: OBCashAccount61Schema.exactOptional(),
    DebtorAgent: OBBranchAndFinancialInstitutionIdentification62Schema.exactOptional(),
    MerchantDetails: OBMerchantDetails1Schema.exactOptional(),
    ProprietaryBankTransactionCode: ProprietaryBankTransactionCodeStructure1Schema.exactOptional(),
    StatementReference: z.array(StatementReferenceSchema).exactOptional(),
    Status: OBEntryStatus1CodeSchema,
    SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
    TransactionId: TransactionIdSchema.exactOptional(),
    TransactionInformation: TransactionInformationSchema.exactOptional(),
    TransactionMutability: OBTransactionMutability1CodeSchema.exactOptional(),
    TransactionReference: TransactionReferenceSchema.exactOptional(),
    ValueDateTime: ValueDateTimeSchema.exactOptional(),
  })
  .meta({ description: 'Provides further details on an entry in the report.' })
  .meta({ ref: 'OBTransaction6Detail' })

export type OBTransaction6Detail = z.infer<typeof OBTransaction6DetailSchema>

export const AccountIdParamsSchema = resolver(z.string())
export const AuthorizationParamsSchema = resolver(z.string())
export const ConsentIdParamsSchema = resolver(z.string())
export const FromBookingDateTimeParamParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const FromStatementDateTimeParamParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const StatementIdParamsSchema = resolver(z.string())
export const ToBookingDateTimeParamParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const ToStatementDateTimeParamParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const XCustomerUserAgentParamsSchema = resolver(z.string())
export const XFapiAuthDateParamsSchema = resolver(
  z
    .string()
    .regex(
      /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
    ),
)
export const XFapiCustomerIpAddressParamsSchema = resolver(z.string())
export const XFapiInteractionIdParamsSchema = resolver(z.string())
export const XIdempotencyKeyParamsSchema = resolver(
  z
    .string()
    .regex(/^(?!\s)(.*)(\S)$/)
    .max(40),
)
export const XJwsSignatureParamsSchema = resolver(z.string())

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
    'application/jose+jwe': { schema: resolver(OBReadConsentResponse1Schema) },
    'application/json': { schema: resolver(OBReadConsentResponse1Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBReadConsentResponse1Schema) },
  },
  description: 'Account Access Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _200AccountsAccountIdBalancesReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBReadBalance1Schema) },
    'application/json': { schema: resolver(OBReadBalance1Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBReadBalance1Schema) },
  },
  description: 'Balances Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _200AccountsAccountIdBeneficiariesReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBReadBeneficiary5Schema) },
    'application/json': { schema: resolver(OBReadBeneficiary5Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBReadBeneficiary5Schema) },
  },
  description: 'Beneficiaries Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _200AccountsAccountIdDirectDebitsReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBReadDirectDebit2Schema) },
    'application/json': { schema: resolver(OBReadDirectDebit2Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBReadDirectDebit2Schema) },
  },
  description: 'Direct Debits Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _200AccountsAccountIdOffersReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBReadOffer1Schema) },
    'application/json': { schema: resolver(OBReadOffer1Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBReadOffer1Schema) },
  },
  description: 'Offers Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _200AccountsAccountIdPartiesReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBReadParty3Schema) },
    'application/json': { schema: resolver(OBReadParty3Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBReadParty3Schema) },
  },
  description: 'Parties Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _200AccountsAccountIdPartyReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBReadParty2Schema) },
    'application/json': { schema: resolver(OBReadParty2Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBReadParty2Schema) },
  },
  description: 'Parties Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _200AccountsAccountIdProductReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBReadProduct2Schema) },
    'application/json': { schema: resolver(OBReadProduct2Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBReadProduct2Schema) },
  },
  description: 'Products Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _200AccountsAccountIdReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBReadAccount6Schema) },
    'application/json': { schema: resolver(OBReadAccount6Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBReadAccount6Schema) },
  },
  description: 'Accounts Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _200AccountsAccountIdScheduledPaymentsReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBReadScheduledPayment3Schema) },
    'application/json': { schema: resolver(OBReadScheduledPayment3Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBReadScheduledPayment3Schema) },
  },
  description: 'Scheduled Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _200AccountsAccountIdStandingOrdersReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBReadStandingOrder6Schema) },
    'application/json': { schema: resolver(OBReadStandingOrder6Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBReadStandingOrder6Schema) },
  },
  description: 'Standing Orders Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _200AccountsAccountIdStatementsReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBReadStatement2Schema) },
    'application/json': { schema: resolver(OBReadStatement2Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBReadStatement2Schema) },
  },
  description: 'Statements Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _200AccountsAccountIdStatementsStatementIdFileReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(FileSchema) },
    'application/json': { schema: resolver(FileSchema) },
    'application/json; charset=utf-8': { schema: resolver(FileSchema) },
  },
  description: 'Statements Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _200AccountsAccountIdStatementsStatementIdReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBReadStatement2Schema) },
    'application/json': { schema: resolver(OBReadStatement2Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBReadStatement2Schema) },
  },
  description: 'Statements Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _200AccountsAccountIdStatementsStatementIdTransactionsReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBReadTransaction6Schema) },
    'application/json': { schema: resolver(OBReadTransaction6Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBReadTransaction6Schema) },
  },
  description: 'Transactions Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _200AccountsAccountIdTransactionsReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBReadTransaction6Schema) },
    'application/json': { schema: resolver(OBReadTransaction6Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBReadTransaction6Schema) },
  },
  description: 'Transactions Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _200AccountsReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBReadAccount6Schema) },
    'application/json': { schema: resolver(OBReadAccount6Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBReadAccount6Schema) },
  },
  description: 'Accounts Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _200BalancesReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBReadBalance1Schema) },
    'application/json': { schema: resolver(OBReadBalance1Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBReadBalance1Schema) },
  },
  description: 'Balances Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _200BeneficiariesReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBReadBeneficiary5Schema) },
    'application/json': { schema: resolver(OBReadBeneficiary5Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBReadBeneficiary5Schema) },
  },
  description: 'Beneficiaries Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _200DirectDebitsReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBReadDirectDebit2Schema) },
    'application/json': { schema: resolver(OBReadDirectDebit2Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBReadDirectDebit2Schema) },
  },
  description: 'Direct Debits Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _200OffersReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBReadOffer1Schema) },
    'application/json': { schema: resolver(OBReadOffer1Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBReadOffer1Schema) },
  },
  description: 'Offers Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _200PartyReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBReadParty2Schema) },
    'application/json': { schema: resolver(OBReadParty2Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBReadParty2Schema) },
  },
  description: 'Parties Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _200ProductsReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBReadProduct2Schema) },
    'application/json': { schema: resolver(OBReadProduct2Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBReadProduct2Schema) },
  },
  description: 'Products Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _200ScheduledPaymentsReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBReadScheduledPayment3Schema) },
    'application/json': { schema: resolver(OBReadScheduledPayment3Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBReadScheduledPayment3Schema) },
  },
  description: 'Scheduled Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _200StandingOrdersReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBReadStandingOrder6Schema) },
    'application/json': { schema: resolver(OBReadStandingOrder6Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBReadStandingOrder6Schema) },
  },
  description: 'Standing Orders Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _200StatementsReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBReadStatement2Schema) },
    'application/json': { schema: resolver(OBReadStatement2Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBReadStatement2Schema) },
  },
  description: 'Statements Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _200TransactionsReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBReadTransaction6Schema) },
    'application/json': { schema: resolver(OBReadTransaction6Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBReadTransaction6Schema) },
  },
  description: 'Transactions Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _201AccountAccessConsentsCreatedResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBReadConsentResponse1Schema) },
    'application/json': { schema: resolver(OBReadConsentResponse1Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBReadConsentResponse1Schema) },
  },
  description: 'Account Access Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _204AccountAccessConsentsConsentIdDeletedResponse = {
  description: 'Account Access Consents Deleted',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _400ErrorResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBErrorResponse1Schema) },
    'application/json': { schema: resolver(OBErrorResponse1Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBErrorResponse1Schema) },
  },
  description: 'Bad request',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _401ErrorResponse = {
  description: 'Unauthorized',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _403ErrorResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBErrorResponse1Schema) },
    'application/json': { schema: resolver(OBErrorResponse1Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBErrorResponse1Schema) },
  },
  description: 'Forbidden',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _404ErrorResponse = {
  description: 'Not found',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _405ErrorResponse = {
  description: 'Method Not Allowed',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _406ErrorResponse = {
  description: 'Not Acceptable',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _415ErrorResponse = {
  description: 'Unsupported Media Type',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _429ErrorResponse = {
  description: 'Too Many Requests',
  headers: {
    'Retry-After': { description: 'Number in seconds to wait', schema: resolver(z.int()) },
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _500ErrorResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBErrorResponse1Schema) },
    'application/json': { schema: resolver(OBErrorResponse1Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBErrorResponse1Schema) },
  },
  description: 'Internal Server Error',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
