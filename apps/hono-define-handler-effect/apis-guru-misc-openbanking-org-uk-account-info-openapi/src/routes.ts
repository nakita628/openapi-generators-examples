import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AccountIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 40, {
    expected: 'a string of at most 40 characters',
  }),
).annotate({
  description:
    'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
})

export type AccountId = Schema.Schema.Type<typeof AccountIdSchema>

export const ActiveOrHistoricCurrencyCode0Schema = Schema.String.check(
  Schema.isPattern(/^[A-Z]{3,3}$/),
).annotate({
  description:
    'Identification of the currency in which the account is held. \nUsage: Currency should only be used in case one and the same account number covers several currencies\nand the initiating party needs to identify which currency needs to be used for settlement on the account.',
})

export type ActiveOrHistoricCurrencyCode0 = Schema.Schema.Type<
  typeof ActiveOrHistoricCurrencyCode0Schema
>

export const ActiveOrHistoricCurrencyCode1Schema = Schema.String.check(
  Schema.isPattern(/^[A-Z]{3,3}$/),
).annotate({
  description:
    'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
})

export type ActiveOrHistoricCurrencyCode1 = Schema.Schema.Type<
  typeof ActiveOrHistoricCurrencyCode1Schema
>

export const AddressLineSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 70, {
    expected: 'a string of at most 70 characters',
  }),
).annotate({
  description:
    'Information that locates and identifies a specific address for a transaction entry, that is presented in free format text.',
})

export type AddressLine = Schema.Schema.Type<typeof AddressLineSchema>

export const BeneficiaryIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 40, {
    expected: 'a string of at most 40 characters',
  }),
).annotate({
  description:
    'A unique and immutable identifier used to identify the beneficiary resource. This identifier has no meaning to the account owner.',
})

export type BeneficiaryId = Schema.Schema.Type<typeof BeneficiaryIdSchema>

export const BookingDateTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    "Date and time when a transaction entry is posted to an account on the account servicer's books.\nUsage: Booking date is the expected booking date, unless the status is booked, in which case it is the actual booking date.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
})

export type BookingDateTime = Schema.Schema.Type<typeof BookingDateTimeSchema>

export const BuildingNumberSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 16, {
    expected: 'a string of at most 16 characters',
  }),
).annotate({ description: 'Number that identifies the position of a building on a street.' })

export type BuildingNumber = Schema.Schema.Type<typeof BuildingNumberSchema>

export const CountryCodeSchema = Schema.String.check(Schema.isPattern(/^[A-Z]{2,2}$/)).annotate({
  description: 'Nation with its own government, occupying a particular territory.',
})

export type CountryCode = Schema.Schema.Type<typeof CountryCodeSchema>

export const CountrySubDivisionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({ description: 'Identifies a subdivision of a country eg, state, region, county.' })

export type CountrySubDivision = Schema.Schema.Type<typeof CountrySubDivisionSchema>

export const CreationDateTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type CreationDateTime = Schema.Schema.Type<typeof CreationDateTimeSchema>

export const DateTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'Date and time associated with the date time type.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type DateTime = Schema.Schema.Type<typeof DateTimeSchema>

export const DebtorReferenceSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({
  description:
    'A reference value provided by the PSU to the PISP while setting up the scheduled payment.',
})

export type DebtorReference = Schema.Schema.Type<typeof DebtorReferenceSchema>

export const Description0Schema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({ description: 'Specifies the description of the account type.' })

export type Description0 = Schema.Schema.Type<typeof Description0Schema>

export const Description1Schema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
).annotate({ description: 'Description that may be available for the statement fee.' })

export type Description1 = Schema.Schema.Type<typeof Description1Schema>

export const Description2Schema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
).annotate({ description: 'Description that may be available for the statement interest.' })

export type Description2 = Schema.Schema.Type<typeof Description2Schema>

export const Description3Schema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 350, {
    expected: 'a string of at most 350 characters',
  }),
).annotate({ description: 'Description to describe the purpose of the code' })

export type Description3 = Schema.Schema.Type<typeof Description3Schema>

export const DirectDebitIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 40, {
    expected: 'a string of at most 40 characters',
  }),
).annotate({
  description:
    'A unique and immutable identifier used to identify the direct debit resource. This identifier has no meaning to the account owner.',
})

export type DirectDebitId = Schema.Schema.Type<typeof DirectDebitIdSchema>

export const EmailAddressSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({ description: 'Address for electronic mail (e-mail).' })

export type EmailAddress = Schema.Schema.Type<typeof EmailAddressSchema>

export const EndDateTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'Date and time at which the statement period ends.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type EndDateTime = Schema.Schema.Type<typeof EndDateTimeSchema>

export const FileSchema = Schema.Struct({})

export type File = Schema.Schema.Type<typeof FileSchema>

export const FinalPaymentDateTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type FinalPaymentDateTime = Schema.Schema.Type<typeof FinalPaymentDateTimeSchema>

export const FirstPaymentDateTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type FirstPaymentDateTime = Schema.Schema.Type<typeof FirstPaymentDateTimeSchema>

export const Frequency0Schema = Schema.String.check(
  Schema.isPattern(
    /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
  ),
).annotate({
  description:
    'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED)\nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
})

export type Frequency0 = Schema.Schema.Type<typeof Frequency0Schema>

export const Frequency1Schema = Schema.String.check(
  Schema.isPattern(
    /^(NotKnown)$|^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
  ),
).annotate({
  description:
    'Individual Definitions:\nNotKnown - Not Known\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlDay - An interval specified in number of calendar days (02 to 31)\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-05 to -01, 01 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED)\nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December.\nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December.\nIndividual Patterns:\nNotKnown (ScheduleCode)\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlDay:NoOfDay (ScheduleCode + NoOfDay)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nNotKnown\nEvryDay\nEvryWorkgDay\nIntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1])\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(NotKnown)$|^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
})

export type Frequency1 = Schema.Schema.Type<typeof Frequency1Schema>

export const FullLegalNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 350, {
    expected: 'a string of at most 350 characters',
  }),
).annotate({ description: 'Specifies a character string with a maximum length of 350 characters.' })

export type FullLegalName = Schema.Schema.Type<typeof FullLegalNameSchema>

export const ISODateTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type ISODateTime = Schema.Schema.Type<typeof ISODateTimeSchema>

export const Identification0Schema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({
  description:
    'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
})

export type Identification0 = Schema.Schema.Type<typeof Identification0Schema>

export const Identification1Schema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({ description: 'Unique and unambiguous identification of the servicing institution.' })

export type Identification1 = Schema.Schema.Type<typeof Identification1Schema>

export const Identification2Schema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({
  description:
    'Unique and unambiguous identification of a financial institution or a branch of a financial institution.',
})

export type Identification2 = Schema.Schema.Type<typeof Identification2Schema>

export const LastPaymentDateTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'The date on which the last (most recent) payment for a Standing Order schedule was made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type LastPaymentDateTime = Schema.Schema.Type<typeof LastPaymentDateTimeSchema>

export const LinksSchema = Schema.StructWithRest(
  Schema.Struct({
    First: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    Last: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    Next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    Prev: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    Self: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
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

export const MandateIdentificationSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({
  description:
    'Direct Debit reference. For AUDDIS service users provide Core Reference. For non AUDDIS service users provide Core reference if possible or last used reference.',
})

export type MandateIdentification = Schema.Schema.Type<typeof MandateIdentificationSchema>

export const MaturityDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'Maturity date of the account.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type MaturityDate = Schema.Schema.Type<typeof MaturityDateSchema>

export const MetaSchema = Schema.StructWithRest(
  Schema.Struct({
    FirstAvailableDateTime: Schema.optionalKey(ISODateTimeSchema),
    LastAvailableDateTime: Schema.optionalKey(ISODateTimeSchema),
    TotalPages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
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

export const ModelSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type Model = Schema.Schema.Type<typeof ModelSchema>

export const Name0Schema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 350, {
    expected: 'a string of at most 350 characters',
  }),
).annotate({
  description:
    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
})

export type Name0 = Schema.Schema.Type<typeof Name0Schema>

export const Name1Schema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 140, {
    expected: 'a string of at most 140 characters',
  }),
).annotate({
  description: 'Name by which an agent is known and which is usually used to identify that agent.',
})

export type Name1 = Schema.Schema.Type<typeof Name1Schema>

export const Name2Schema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 70, {
    expected: 'a string of at most 70 characters',
  }),
).annotate({ description: 'Name of Service User.' })

export type Name2 = Schema.Schema.Type<typeof Name2Schema>

export const Name3Schema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 350, {
    expected: 'a string of at most 350 characters',
  }),
).annotate({
  description: 'Name by which a party is known and which is usually used to identify that party.',
})

export type Name3 = Schema.Schema.Type<typeof Name3Schema>

export const Name4Schema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 70, {
    expected: 'a string of at most 70 characters',
  }),
).annotate({ description: 'Long name associated with the code' })

export type Name4 = Schema.Schema.Type<typeof Name4Schema>

export const NextPaymentDateTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'The date on which the next payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type NextPaymentDateTime = Schema.Schema.Type<typeof NextPaymentDateTimeSchema>

export const NicknameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 70, {
    expected: 'a string of at most 70 characters',
  }),
).annotate({
  description:
    'The nickname of the account, assigned by the account owner in order to provide an additional means of identification of the account.',
})

export type Nickname = Schema.Schema.Type<typeof NicknameSchema>

export const NumberOfPaymentsSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({
  description:
    'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
})

export type NumberOfPayments = Schema.Schema.Type<typeof NumberOfPaymentsSchema>

export const Number0Schema = Schema.Number.check(Schema.isInt()).annotate({
  description:
    'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it�s part of a government scheme, or whether the rate may vary dependent on the applicant�s circumstances.',
})

export type Number0 = Schema.Schema.Type<typeof Number0Schema>

export const Number1Schema = Schema.Number.check(Schema.isInt()).annotate({
  description:
    'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
})

export type Number1 = Schema.Schema.Type<typeof Number1Schema>

export const OBExternalAccountIdentification4CodeSchema = Schema.String.annotate({
  description:
    'Name of the identification scheme, in a coded form as published in an external list.',
})

export type OBExternalAccountIdentification4Code = Schema.Schema.Type<
  typeof OBExternalAccountIdentification4CodeSchema
>

export const SecondaryIdentificationSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 34, {
    expected: 'a string of at most 34 characters',
  }),
).annotate({
  description:
    'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
})

export type SecondaryIdentification = Schema.Schema.Type<typeof SecondaryIdentificationSchema>

export const OBExternalAccountSubType1CodeSchema = Schema.Literals([
  'ChargeCard',
  'CreditCard',
  'CurrentAccount',
  'EMoney',
  'Loan',
  'Mortgage',
  'PrePaidCard',
  'Savings',
]).annotate({ description: 'Specifies the sub type of account (product family group).' })

export type OBExternalAccountSubType1Code = Schema.Schema.Type<
  typeof OBExternalAccountSubType1CodeSchema
>

export const OBExternalAccountType1CodeSchema = Schema.Literals(['Business', 'Personal']).annotate({
  description: 'Specifies the type of account (personal or business).',
})

export type OBExternalAccountType1Code = Schema.Schema.Type<typeof OBExternalAccountType1CodeSchema>

export const OBExternalFinancialInstitutionIdentification4CodeSchema = Schema.String.annotate({
  description:
    'Name of the identification scheme, in a coded form as published in an external list.',
})

export type OBExternalFinancialInstitutionIdentification4Code = Schema.Schema.Type<
  typeof OBExternalFinancialInstitutionIdentification4CodeSchema
>

export const OBBranchAndFinancialInstitutionIdentification50Schema = Schema.Struct({
  Identification: Identification1Schema,
  SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema,
}).annotate({
  description:
    'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.',
})

export type OBBranchAndFinancialInstitutionIdentification50 = Schema.Schema.Type<
  typeof OBBranchAndFinancialInstitutionIdentification50Schema
>

export const OBAccountStatus1CodeSchema = Schema.Literals([
  'Deleted',
  'Disabled',
  'Enabled',
  'Pending',
  'ProForma',
]).annotate({ description: 'Specifies the status of account resource in code form.' })

export type OBAccountStatus1Code = Schema.Schema.Type<typeof OBAccountStatus1CodeSchema>

export const StatusUpdateDateTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type StatusUpdateDateTime = Schema.Schema.Type<typeof StatusUpdateDateTimeSchema>

export const OBAccount4Schema = Schema.Struct({
  Account: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        Identification: Identification0Schema,
        Name: Schema.optionalKey(Name0Schema),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
      }).annotate({ description: 'Provides the details to identify an account.' }),
    ),
  ),
  AccountId: AccountIdSchema,
  AccountSubType: OBExternalAccountSubType1CodeSchema,
  AccountType: OBExternalAccountType1CodeSchema,
  Currency: ActiveOrHistoricCurrencyCode0Schema,
  Description: Schema.optionalKey(Description0Schema),
  Nickname: Schema.optionalKey(NicknameSchema),
  Servicer: Schema.optionalKey(OBBranchAndFinancialInstitutionIdentification50Schema),
  Status: Schema.optionalKey(OBAccountStatus1CodeSchema),
  StatusUpdateDateTime: Schema.optionalKey(StatusUpdateDateTimeSchema),
}).annotate({
  description:
    'Unambiguous identification of the account to which credit and debit entries are made.',
})

export type OBAccount4 = Schema.Schema.Type<typeof OBAccount4Schema>

export const OBAccount4BasicSchema = Schema.Struct({
  AccountId: AccountIdSchema,
  AccountSubType: OBExternalAccountSubType1CodeSchema,
  AccountType: OBExternalAccountType1CodeSchema,
  Currency: ActiveOrHistoricCurrencyCode0Schema,
  Description: Schema.optionalKey(Description0Schema),
  Nickname: Schema.optionalKey(NicknameSchema),
  Status: Schema.optionalKey(OBAccountStatus1CodeSchema),
  StatusUpdateDateTime: Schema.optionalKey(StatusUpdateDateTimeSchema),
}).annotate({
  description:
    'Unambiguous identification of the account to which credit and debit entries are made.',
})

export type OBAccount4Basic = Schema.Schema.Type<typeof OBAccount4BasicSchema>

export const OBAccount4DetailSchema = Schema.Struct({
  Account: Schema.Array(
    Schema.Struct({
      Identification: Identification0Schema,
      Name: Schema.optionalKey(Name0Schema),
      SchemeName: OBExternalAccountIdentification4CodeSchema,
      SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
    }).annotate({ description: 'Provides the details to identify an account.' }),
  ),
  AccountId: AccountIdSchema,
  AccountSubType: OBExternalAccountSubType1CodeSchema,
  AccountType: OBExternalAccountType1CodeSchema,
  Currency: ActiveOrHistoricCurrencyCode0Schema,
  Description: Schema.optionalKey(Description0Schema),
  Nickname: Schema.optionalKey(NicknameSchema),
  Servicer: Schema.optionalKey(OBBranchAndFinancialInstitutionIdentification50Schema),
  Status: Schema.optionalKey(OBAccountStatus1CodeSchema),
  StatusUpdateDateTime: Schema.optionalKey(StatusUpdateDateTimeSchema),
}).annotate({
  description:
    'Unambiguous identification of the account to which credit and debit entries are made.',
})

export type OBAccount4Detail = Schema.Schema.Type<typeof OBAccount4DetailSchema>

export const OpeningDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'Date on which the account and related basic services are effectively operational for the account owner.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type OpeningDate = Schema.Schema.Type<typeof OpeningDateSchema>

export const OBExternalSwitchStatusCodeSchema = Schema.String.annotate({
  description: 'Specifies the switch status for the account, in a coded form.',
})

export type OBExternalSwitchStatusCode = Schema.Schema.Type<typeof OBExternalSwitchStatusCodeSchema>

export const OBAccount6Schema = Schema.StructWithRest(
  Schema.Struct({
    Account: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          Identification: Identification0Schema,
          Name: Schema.optionalKey(Name0Schema),
          SchemeName: OBExternalAccountIdentification4CodeSchema,
          SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
        }).annotate({ description: 'Provides the details to identify an account.' }),
      ),
    ),
    AccountId: AccountIdSchema,
    AccountSubType: Schema.optionalKey(OBExternalAccountSubType1CodeSchema),
    AccountType: Schema.optionalKey(OBExternalAccountType1CodeSchema),
    Currency: Schema.optionalKey(ActiveOrHistoricCurrencyCode0Schema),
    Description: Schema.optionalKey(Description0Schema),
    MaturityDate: Schema.optionalKey(MaturityDateSchema),
    Nickname: Schema.optionalKey(NicknameSchema),
    OpeningDate: Schema.optionalKey(OpeningDateSchema),
    Servicer: Schema.optionalKey(OBBranchAndFinancialInstitutionIdentification50Schema),
    Status: Schema.optionalKey(OBAccountStatus1CodeSchema),
    StatusUpdateDateTime: Schema.optionalKey(StatusUpdateDateTimeSchema),
    SwitchStatus: Schema.optionalKey(OBExternalSwitchStatusCodeSchema),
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
          'MaturityDate',
          'Nickname',
          'OpeningDate',
          'Servicer',
          'Status',
          'StatusUpdateDateTime',
          'SwitchStatus',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Unambiguous identification of the account to which credit and debit entries are made. The following fields are optional only for accounts that are switched:\n\n  * Data.Currency  \n  * Data.AccountType  \n  * Data.AccountSubType\n\nFor all other accounts, the fields must be populated by the ASPSP.',
  })

export type OBAccount6 = Schema.Schema.Type<typeof OBAccount6Schema>

export const OBAccount6BasicSchema = Schema.StructWithRest(
  Schema.Struct({
    AccountId: AccountIdSchema,
    AccountSubType: OBExternalAccountSubType1CodeSchema,
    AccountType: OBExternalAccountType1CodeSchema,
    Currency: ActiveOrHistoricCurrencyCode0Schema,
    Description: Schema.optionalKey(Description0Schema),
    MaturityDate: Schema.optionalKey(MaturityDateSchema),
    Nickname: Schema.optionalKey(NicknameSchema),
    OpeningDate: Schema.optionalKey(OpeningDateSchema),
    Status: Schema.optionalKey(OBAccountStatus1CodeSchema),
    StatusUpdateDateTime: Schema.optionalKey(StatusUpdateDateTimeSchema),
    SwitchStatus: Schema.optionalKey(OBExternalSwitchStatusCodeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AccountId',
          'AccountSubType',
          'AccountType',
          'Currency',
          'Description',
          'MaturityDate',
          'Nickname',
          'OpeningDate',
          'Status',
          'StatusUpdateDateTime',
          'SwitchStatus',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Unambiguous identification of the account to which credit and debit entries are made.',
  })

export type OBAccount6Basic = Schema.Schema.Type<typeof OBAccount6BasicSchema>

export const OBAccount6DetailSchema = Schema.StructWithRest(
  Schema.Struct({
    Account: Schema.Array(
      Schema.Struct({
        Identification: Identification0Schema,
        Name: Schema.optionalKey(Name0Schema),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
      }).annotate({ description: 'Provides the details to identify an account.' }),
    ),
    AccountId: AccountIdSchema,
    AccountSubType: OBExternalAccountSubType1CodeSchema,
    AccountType: OBExternalAccountType1CodeSchema,
    Currency: ActiveOrHistoricCurrencyCode0Schema,
    Description: Schema.optionalKey(Description0Schema),
    MaturityDate: Schema.optionalKey(MaturityDateSchema),
    Nickname: Schema.optionalKey(NicknameSchema),
    OpeningDate: Schema.optionalKey(OpeningDateSchema),
    Servicer: Schema.optionalKey(OBBranchAndFinancialInstitutionIdentification50Schema),
    Status: Schema.optionalKey(OBAccountStatus1CodeSchema),
    StatusUpdateDateTime: Schema.optionalKey(StatusUpdateDateTimeSchema),
    SwitchStatus: Schema.optionalKey(OBExternalSwitchStatusCodeSchema),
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
          'MaturityDate',
          'Nickname',
          'OpeningDate',
          'Servicer',
          'Status',
          'StatusUpdateDateTime',
          'SwitchStatus',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Unambiguous identification of the account to which credit and debit entries are made.',
  })

export type OBAccount6Detail = Schema.Schema.Type<typeof OBAccount6DetailSchema>

export const OBActiveCurrencyAndAmountSimpleTypeSchema = Schema.String.check(
  Schema.isPattern(/^\d{1,13}$|^\d{1,13}\.\d{1,5}$/),
).annotate({
  description:
    'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
})

export type OBActiveCurrencyAndAmountSimpleType = Schema.Schema.Type<
  typeof OBActiveCurrencyAndAmountSimpleTypeSchema
>

export const OBActiveOrHistoricCurrencyAndAmount0Schema = Schema.Struct({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).annotate({ description: 'The amount of the most recent direct debit collection.' })

export type OBActiveOrHistoricCurrencyAndAmount0 = Schema.Schema.Type<
  typeof OBActiveOrHistoricCurrencyAndAmount0Schema
>

export const OBActiveOrHistoricCurrencyAndAmount1Schema = Schema.Struct({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).annotate({
  description:
    'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
})

export type OBActiveOrHistoricCurrencyAndAmount1 = Schema.Schema.Type<
  typeof OBActiveOrHistoricCurrencyAndAmount1Schema
>

export const OBActiveOrHistoricCurrencyAndAmount10Schema = Schema.Struct({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).annotate({ description: 'Transaction charges to be paid by the charge bearer.' })

export type OBActiveOrHistoricCurrencyAndAmount10 = Schema.Schema.Type<
  typeof OBActiveOrHistoricCurrencyAndAmount10Schema
>

export const OBActiveOrHistoricCurrencyAndAmount11Schema = Schema.Struct({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).annotate({ description: 'The amount of the last (most recent) Standing Order instruction.' })

export type OBActiveOrHistoricCurrencyAndAmount11 = Schema.Schema.Type<
  typeof OBActiveOrHistoricCurrencyAndAmount11Schema
>

export const OBActiveOrHistoricCurrencyAndAmount2Schema = Schema.Struct({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).annotate({ description: 'The amount of the first Standing Order' })

export type OBActiveOrHistoricCurrencyAndAmount2 = Schema.Schema.Type<
  typeof OBActiveOrHistoricCurrencyAndAmount2Schema
>

export const OBActiveOrHistoricCurrencyAndAmount3Schema = Schema.Struct({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).annotate({ description: 'The amount of the next Standing Order.' })

export type OBActiveOrHistoricCurrencyAndAmount3 = Schema.Schema.Type<
  typeof OBActiveOrHistoricCurrencyAndAmount3Schema
>

export const OBActiveOrHistoricCurrencyAndAmount4Schema = Schema.Struct({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).annotate({ description: 'The amount of the final Standing Order' })

export type OBActiveOrHistoricCurrencyAndAmount4 = Schema.Schema.Type<
  typeof OBActiveOrHistoricCurrencyAndAmount4Schema
>

export const OBActiveOrHistoricCurrencyAndAmount5Schema = Schema.Struct({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).annotate({ description: 'Amount of money associated with the statement benefit type.' })

export type OBActiveOrHistoricCurrencyAndAmount5 = Schema.Schema.Type<
  typeof OBActiveOrHistoricCurrencyAndAmount5Schema
>

export const OBActiveOrHistoricCurrencyAndAmount6Schema = Schema.Struct({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).annotate({ description: 'Amount of money associated with the statement fee type.' })

export type OBActiveOrHistoricCurrencyAndAmount6 = Schema.Schema.Type<
  typeof OBActiveOrHistoricCurrencyAndAmount6Schema
>

export const OBActiveOrHistoricCurrencyAndAmount7Schema = Schema.Struct({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).annotate({ description: 'Amount of money associated with the statement interest amount type.' })

export type OBActiveOrHistoricCurrencyAndAmount7 = Schema.Schema.Type<
  typeof OBActiveOrHistoricCurrencyAndAmount7Schema
>

export const OBActiveOrHistoricCurrencyAndAmount8Schema = Schema.Struct({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).annotate({ description: 'Amount of money associated with the amount type.' })

export type OBActiveOrHistoricCurrencyAndAmount8 = Schema.Schema.Type<
  typeof OBActiveOrHistoricCurrencyAndAmount8Schema
>

export const OBActiveOrHistoricCurrencyAndAmount9Schema = Schema.Struct({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).annotate({ description: 'Amount of money in the cash transaction entry.' })

export type OBActiveOrHistoricCurrencyAndAmount9 = Schema.Schema.Type<
  typeof OBActiveOrHistoricCurrencyAndAmount9Schema
>

export const OBAddressTypeCodeSchema = Schema.Literals([
  'Business',
  'Correspondence',
  'DeliveryTo',
  'MailTo',
  'POBox',
  'Postal',
  'Residential',
  'Statement',
]).annotate({ description: 'Identifies the nature of the postal address.' })

export type OBAddressTypeCode = Schema.Schema.Type<typeof OBAddressTypeCodeSchema>

export const OBBCAData1Schema = Schema.StructWithRest(
  Schema.Struct({
    CreditInterest: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          TierBandSet: Schema.Array(
            Schema.Struct({
              CalculationMethod: Schema.optionalKey(
                Schema.Literals(['Compound', 'SimpleInterest']).annotate({
                  description: 'Methods of calculating interest',
                }),
              ),
              Destination: Schema.Literals(['PayAway', 'SelfCredit']).annotate({
                description:
                  'Describes whether accrued interest is payable only to the BCA or to another bank account',
              }),
              Notes: Schema.optionalKey(
                Schema.Array(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 2000, {
                      expected: 'a string of at most 2000 characters',
                    }),
                  ).annotate({ description: 'maxLength 2000 text' }),
                ).annotate({
                  description: 'Optional additional notes to supplement the Tier Band Set details',
                }),
              ),
              TierBand: Schema.Array(
                Schema.Struct({
                  AER: Schema.String.check(
                    Schema.isPattern(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                  ).annotate({
                    description:
                      'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \n\nRead more: Annual Equivalent Rate (AER) http://www.investopedia.com/terms/a/aer.asp#ixzz4gfR7IO1A',
                  }),
                  ApplicationFrequency: Schema.Literals([
                    'Daily',
                    'HalfYearly',
                    'Monthly',
                    'Other',
                    'Quarterly',
                    'PerStatementDate',
                    'Weekly',
                    'Yearly',
                  ]).annotate({
                    description:
                      "How often is interest applied to the BCA for this tier/band i.e. how often the financial institution pays accumulated interest to the customer's BCA.",
                  }),
                  BankInterestRate: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                    ).annotate({ description: 'Bank Interest for the BCA product' }),
                  ),
                  BankInterestRateType: Schema.optionalKey(
                    Schema.Literals(['Gross', 'Other']).annotate({
                      description:
                        'Interest rate types, other than AER, which financial institutions may use to describe the annual interest rate payable to the BCA.',
                    }),
                  ),
                  CalculationFrequency: Schema.optionalKey(
                    Schema.Literals([
                      'Daily',
                      'HalfYearly',
                      'Monthly',
                      'Other',
                      'Quarterly',
                      'PerStatementDate',
                      'Weekly',
                      'Yearly',
                    ]).annotate({
                      description: 'How often is credit interest calculated for the account.',
                    }),
                  ),
                  DepositInterestAppliedCoverage: Schema.optionalKey(
                    Schema.Literals(['Banded', 'Tiered', 'Whole']).annotate({
                      description: 'Amount on which Interest applied.',
                    }),
                  ),
                  FixedVariableInterestRateType: Schema.Literals(['Fixed', 'Variable']).annotate({
                    description: 'Type of interest rate, Fixed or Variable',
                  }),
                  Identification: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 35, {
                        expected: 'a string of at most 35 characters',
                      }),
                    ).annotate({
                      description:
                        'Unique and unambiguous identification of a  Tier Band for a BCA.',
                    }),
                  ),
                  Notes: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 2000, {
                          expected: 'a string of at most 2000 characters',
                        }),
                      ).annotate({ description: 'maxLength 2000 text' }),
                    ).annotate({
                      description: 'Optional additional notes to supplement the Tier Band details',
                    }),
                  ),
                  OtherApplicationFrequency: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        Code: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^\w{0,4}$/),
                            Schema.makeFilter((input) => [...input].length >= 0, {
                              expected: 'a string of at least 0 characters',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 4, {
                              expected: 'a string of at most 4 characters',
                            }),
                          ).annotate({
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          }),
                        ),
                        Description: Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 350, {
                            expected: 'a string of at most 350 characters',
                          }),
                        ).annotate({
                          description: 'Description to describe the purpose of the code',
                        }),
                        Name: Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 70, {
                            expected: 'a string of at most 70 characters',
                          }),
                        ).annotate({ description: 'Long name associated with the code' }),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['Code', 'Description', 'Name'].includes(key),
                          ),
                        ),
                      )
                      .annotate({
                        description:
                          'Other application frequencies that are not available in the standard code list',
                      }),
                  ),
                  OtherBankInterestType: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        Code: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^\w{0,4}$/),
                            Schema.makeFilter((input) => [...input].length >= 0, {
                              expected: 'a string of at least 0 characters',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 4, {
                              expected: 'a string of at most 4 characters',
                            }),
                          ).annotate({
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          }),
                        ),
                        Description: Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 350, {
                            expected: 'a string of at most 350 characters',
                          }),
                        ).annotate({
                          description: 'Description to describe the purpose of the code',
                        }),
                        Name: Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 70, {
                            expected: 'a string of at most 70 characters',
                          }),
                        ).annotate({ description: 'Long name associated with the code' }),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['Code', 'Description', 'Name'].includes(key),
                          ),
                        ),
                      )
                      .annotate({
                        description:
                          'Other interest rate types which are not available in the standard code list',
                      }),
                  ),
                  OtherCalculationFrequency: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        Code: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^\w{0,4}$/),
                            Schema.makeFilter((input) => [...input].length >= 0, {
                              expected: 'a string of at least 0 characters',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 4, {
                              expected: 'a string of at most 4 characters',
                            }),
                          ).annotate({
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          }),
                        ),
                        Description: Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 350, {
                            expected: 'a string of at most 350 characters',
                          }),
                        ).annotate({
                          description: 'Description to describe the purpose of the code',
                        }),
                        Name: Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 70, {
                            expected: 'a string of at most 70 characters',
                          }),
                        ).annotate({ description: 'Long name associated with the code' }),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['Code', 'Description', 'Name'].includes(key),
                          ),
                        ),
                      )
                      .annotate({
                        description:
                          'Other calculation frequency which is not available in the standard code set.',
                      }),
                  ),
                  TierValueMaximum: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                    ).annotate({
                      description:
                        'Maximum deposit value for which the credit interest tier applies.',
                    }),
                  ),
                  TierValueMinimum: Schema.String.check(
                    Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                  ).annotate({
                    description:
                      'Minimum deposit value for which the credit interest tier applies.',
                  }),
                }).annotate({ description: 'Tier Band Details' }),
              )
                .check(Schema.isMinLength(1))
                .annotate({ description: 'Tier Band Details' }),
              TierBandMethod: Schema.Literals(['Banded', 'Tiered', 'Whole']).annotate({
                description:
                  'The methodology of how credit interest is paid/applied. It can be:-\n\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n\n3. Whole\nThe same interest rate is applied irrespective of the BCA balance',
              }),
            }).annotate({
              description: 'The group of tiers or bands for which credit interest can be applied.',
            }),
          )
            .check(Schema.isMinLength(1))
            .annotate({
              description: 'The group of tiers or bands for which credit interest can be applied.',
            }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['TierBandSet'].includes(key)),
          ),
        )
        .annotate({
          description: 'Details about the interest that may be payable to the BCA account holders',
        }),
    ),
    OtherFeesCharges: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          FeeChargeCap: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                CappingPeriod: Schema.optionalKey(
                  Schema.Literals([
                    'Day',
                    'Half Year',
                    'Month',
                    'Quarter',
                    'Week',
                    'Year',
                  ]).annotate({
                    description:
                      'Period e.g. day, week, month etc. for which the fee/charge is capped',
                  }),
                ),
                FeeCapAmount: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                  ).annotate({
                    description:
                      'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                  }),
                ),
                FeeCapOccurrence: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                  ).annotate({
                    description:
                      'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                  }),
                ),
                FeeType: Schema.Array(
                  Schema.Literals([
                    'Other',
                    'ServiceCAccountFee',
                    'ServiceCAccountFeeMonthly',
                    'ServiceCAccountFeeQuarterly',
                    'ServiceCFixedTariff',
                    'ServiceCBusiDepAccBreakage',
                    'ServiceCMinimumMonthlyFee',
                    'ServiceCOther',
                  ]).annotate({ description: 'Fee/charge type which is being capped' }),
                )
                  .check(Schema.isMinLength(1))
                  .annotate({ description: 'Fee/charge type which is being capped' }),
                MinMaxType: Schema.Literals(['Minimum', 'Maximum']).annotate({
                  description: 'Min Max type',
                }),
                Notes: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 2000, {
                        expected: 'a string of at most 2000 characters',
                      }),
                    ).annotate({ description: 'maxLength 2000 text' }),
                  ).annotate({
                    description: 'Free text for adding  extra details for fee charge cap',
                  }),
                ),
                OtherFeeType: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      Code: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(/^\w{0,4}$/),
                          Schema.makeFilter((input) => [...input].length >= 0, {
                            expected: 'a string of at least 0 characters',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 4, {
                            expected: 'a string of at most 4 characters',
                          }),
                        ).annotate({
                          description:
                            'The four letter Mnemonic used within an XML file to identify a code',
                        }),
                      ),
                      Description: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 350, {
                          expected: 'a string of at most 350 characters',
                        }),
                      ).annotate({
                        description: 'Description to describe the purpose of the code',
                      }),
                      Name: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 70, {
                          expected: 'a string of at most 70 characters',
                        }),
                      ).annotate({ description: 'Long name associated with the code' }),
                    }).annotate({
                      description:
                        'Other fee type code which is not available in the standard code set',
                    }),
                  ).annotate({
                    description:
                      'Other fee type code which is not available in the standard code set',
                  }),
                ),
              }).annotate({
                description:
                  'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
              }),
            ).annotate({
              description:
                'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
            }),
          ),
          FeeChargeDetail: Schema.Array(
            Schema.Struct({
              ApplicationFrequency: Schema.Literals([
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
              ]).annotate({
                description: 'How frequently the fee/charge is applied to the account',
              }),
              CalculationFrequency: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({ description: 'How frequently the fee/charge is calculated' }),
              ),
              FeeAmount: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)).annotate(
                  {
                    description:
                      'Fee Amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                  },
                ),
              ),
              FeeApplicableRange: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    MaximumAmount: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                      ).annotate({
                        description:
                          'Maximum Amount on which fee is applicable (where it is expressed as an amount)',
                      }),
                    ),
                    MaximumRate: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                      ).annotate({
                        description:
                          'Maximum rate on which fee/charge is applicable(where it is expressed as an rate)',
                      }),
                    ),
                    MinimumAmount: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                      ).annotate({
                        description:
                          'Minimum Amount on which fee/charge is applicable (where it is expressed as an amount)',
                      }),
                    ),
                    MinimumRate: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                      ).annotate({
                        description:
                          'Minimum rate on which fee/charge is applicable(where it is expressed as an rate)',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['MaximumAmount', 'MaximumRate', 'MinimumAmount', 'MinimumRate'].includes(
                          key,
                        ),
                      ),
                    ),
                  )
                  .annotate({
                    description: 'Range or amounts or rates for which the fee/charge applies',
                  }),
              ),
              FeeCategory: Schema.Literals(['Other', 'Servicing']).annotate({
                description: 'Categorisation of fees and charges into standard categories.',
              }),
              FeeChargeCap: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    CappingPeriod: Schema.optionalKey(
                      Schema.Literals([
                        'Day',
                        'Half Year',
                        'Month',
                        'Quarter',
                        'Week',
                        'Year',
                      ]).annotate({
                        description:
                          'Period e.g. day, week, month etc. for which the fee/charge is capped',
                      }),
                    ),
                    FeeCapAmount: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                      ).annotate({
                        description:
                          'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                      }),
                    ),
                    FeeCapOccurrence: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description:
                          'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                      }),
                    ),
                    FeeType: Schema.Array(
                      Schema.Literals([
                        'Other',
                        'ServiceCAccountFee',
                        'ServiceCAccountFeeMonthly',
                        'ServiceCAccountFeeQuarterly',
                        'ServiceCFixedTariff',
                        'ServiceCBusiDepAccBreakage',
                        'ServiceCMinimumMonthlyFee',
                        'ServiceCOther',
                      ]).annotate({ description: 'Fee/charge type which is being capped' }),
                    )
                      .check(Schema.isMinLength(1))
                      .annotate({ description: 'Fee/charge type which is being capped' }),
                    MinMaxType: Schema.Literals(['Minimum', 'Maximum']).annotate({
                      description: 'Min Max type',
                    }),
                    Notes: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 2000, {
                            expected: 'a string of at most 2000 characters',
                          }),
                        ).annotate({ description: 'maxLength 2000 text' }),
                      ).annotate({
                        description: 'Free text for adding  extra details for fee charge cap',
                      }),
                    ),
                    OtherFeeType: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          Code: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(/^\w{0,4}$/),
                              Schema.makeFilter((input) => [...input].length >= 0, {
                                expected: 'a string of at least 0 characters',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 4, {
                                expected: 'a string of at most 4 characters',
                              }),
                            ).annotate({
                              description:
                                'The four letter Mnemonic used within an XML file to identify a code',
                            }),
                          ),
                          Description: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 350, {
                              expected: 'a string of at most 350 characters',
                            }),
                          ).annotate({
                            description: 'Description to describe the purpose of the code',
                          }),
                          Name: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 70, {
                              expected: 'a string of at most 70 characters',
                            }),
                          ).annotate({ description: 'Long name associated with the code' }),
                        }).annotate({
                          description:
                            'Other fee type code which is not available in the standard code set',
                        }),
                      ).annotate({
                        description:
                          'Other fee type code which is not available in the standard code set',
                      }),
                    ),
                  }).annotate({
                    description:
                      'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                  }),
                ).annotate({
                  description:
                    'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                }),
              ),
              FeeRate: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)).annotate({
                  description:
                    'Rate charged for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                }),
              ),
              FeeRateType: Schema.optionalKey(
                Schema.Literals(['Gross', 'Other']).annotate({
                  description:
                    'Rate type for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                }),
              ),
              FeeType: Schema.Literals([
                'Other',
                'ServiceCAccountFee',
                'ServiceCAccountFeeMonthly',
                'ServiceCAccountFeeQuarterly',
                'ServiceCFixedTariff',
                'ServiceCBusiDepAccBreakage',
                'ServiceCMinimumMonthlyFee',
                'ServiceCOther',
              ]).annotate({ description: 'Fee/Charge Type' }),
              NegotiableIndicator: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Fee/charge which is usually negotiable rather than a fixed amount',
                }),
              ),
              Notes: Schema.optionalKey(
                Schema.Array(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 2000, {
                      expected: 'a string of at most 2000 characters',
                    }),
                  ).annotate({ description: 'maxLength 2000 text' }),
                ).annotate({
                  description: 'Optional additional notes to supplement the fee/charge details.',
                }),
              ),
              OtherApplicationFrequency: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    Code: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^\w{0,4}$/),
                        Schema.makeFilter((input) => [...input].length >= 0, {
                          expected: 'a string of at least 0 characters',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 4, {
                          expected: 'a string of at most 4 characters',
                        }),
                      ).annotate({
                        description:
                          'The four letter Mnemonic used within an XML file to identify a code',
                      }),
                    ),
                    Description: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({ description: 'Description to describe the purpose of the code' }),
                    Name: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 70, {
                        expected: 'a string of at most 70 characters',
                      }),
                    ).annotate({ description: 'Long name associated with the code' }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['Code', 'Description', 'Name'].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description:
                      'Other application frequencies not covered in the standard code list',
                  }),
              ),
              OtherCalculationFrequency: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    Code: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^\w{0,4}$/),
                        Schema.makeFilter((input) => [...input].length >= 0, {
                          expected: 'a string of at least 0 characters',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 4, {
                          expected: 'a string of at most 4 characters',
                        }),
                      ).annotate({
                        description:
                          'The four letter Mnemonic used within an XML file to identify a code',
                      }),
                    ),
                    Description: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({ description: 'Description to describe the purpose of the code' }),
                    Name: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 70, {
                        expected: 'a string of at most 70 characters',
                      }),
                    ).annotate({ description: 'Long name associated with the code' }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['Code', 'Description', 'Name'].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description:
                      'Other calculation frequency which is not available in standard code set.',
                  }),
              ),
              OtherFeeCategoryType: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    Code: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^\w{0,4}$/),
                        Schema.makeFilter((input) => [...input].length >= 0, {
                          expected: 'a string of at least 0 characters',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 4, {
                          expected: 'a string of at most 4 characters',
                        }),
                      ).annotate({
                        description:
                          'The four letter Mnemonic used within an XML file to identify a code',
                      }),
                    ),
                    Description: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({ description: 'Description to describe the purpose of the code' }),
                    Name: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 70, {
                        expected: 'a string of at most 70 characters',
                      }),
                    ).annotate({ description: 'Long name associated with the code' }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Code', 'Description', 'Name'].includes(key),
                    ),
                  ),
                ),
              ),
              OtherFeeRateType: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    Code: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^\w{0,4}$/),
                        Schema.makeFilter((input) => [...input].length >= 0, {
                          expected: 'a string of at least 0 characters',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 4, {
                          expected: 'a string of at most 4 characters',
                        }),
                      ).annotate({
                        description:
                          'The four letter Mnemonic used within an XML file to identify a code',
                      }),
                    ),
                    Description: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({ description: 'Description to describe the purpose of the code' }),
                    Name: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 70, {
                        expected: 'a string of at most 70 characters',
                      }),
                    ).annotate({ description: 'Long name associated with the code' }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['Code', 'Description', 'Name'].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description:
                      'Other fee rate type which is not available in the standard code set',
                  }),
              ),
              OtherFeeType: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    Code: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^\w{0,4}$/),
                        Schema.makeFilter((input) => [...input].length >= 0, {
                          expected: 'a string of at least 0 characters',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 4, {
                          expected: 'a string of at most 4 characters',
                        }),
                      ).annotate({
                        description:
                          'The four letter Mnemonic used within an XML file to identify a code',
                      }),
                    ),
                    Description: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({ description: 'Description to describe the purpose of the code' }),
                    FeeCategory: Schema.Literals(['Other', 'Servicing']).annotate({
                      description: 'Categorisation of fees and charges into standard categories.',
                    }),
                    Name: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 70, {
                        expected: 'a string of at most 70 characters',
                      }),
                    ).annotate({ description: 'Long name associated with the code' }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['Code', 'Description', 'FeeCategory', 'Name'].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description:
                      'Other Fee/charge type which is not available in the standard code set',
                  }),
              ),
            }).annotate({ description: 'Other fees/charges details' }),
          )
            .check(Schema.isMinLength(1))
            .annotate({ description: 'Other fees/charges details' }),
          OtherTariffType: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                Code: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^\w{0,4}$/),
                    Schema.makeFilter((input) => [...input].length >= 0, {
                      expected: 'a string of at least 0 characters',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 4, {
                      expected: 'a string of at most 4 characters',
                    }),
                  ).annotate({
                    description:
                      'The four letter Mnemonic used within an XML file to identify a code',
                  }),
                ),
                Description: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 350, {
                    expected: 'a string of at most 350 characters',
                  }),
                ).annotate({ description: 'Description to describe the purpose of the code' }),
                Name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 70, {
                    expected: 'a string of at most 70 characters',
                  }),
                ).annotate({ description: 'Long name associated with the code' }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['Code', 'Description', 'Name'].includes(key)),
                ),
              )
              .annotate({ description: 'Other tariff type which is not in the standard list.' }),
          ),
          TariffName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 350, {
                expected: 'a string of at most 350 characters',
              }),
            ).annotate({ description: 'Name of the tariff' }),
          ),
          TariffType: Schema.optionalKey(
            Schema.Literals(['Electronic', 'Mixed', 'Other']).annotate({
              description: 'TariffType which defines the fee and charges.',
            }),
          ),
        }).annotate({
          description:
            'Contains details of fees and charges which are not associated with either Overdraft or features/benefits',
        }),
      ).annotate({
        description:
          'Contains details of fees and charges which are not associated with either Overdraft or features/benefits',
      }),
    ),
    Overdraft: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          Notes: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 2000, {
                  expected: 'a string of at most 2000 characters',
                }),
              ).annotate({ description: 'maxLength 2000 text' }),
            ).annotate({ description: 'Associated Notes about the overdraft rates' }),
          ),
          OverdraftTierBandSet: Schema.Array(
            Schema.Struct({
              AuthorisedIndicator: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Indicates if the Overdraft is authorised (Y) or unauthorised (N)',
                }),
              ),
              BufferAmount: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)).annotate(
                  {
                    description:
                      'When a customer exceeds their credit limit, a financial institution will not charge the customer unauthorised overdraft charges if they do not exceed by more than the buffer amount. Note: Authorised overdraft charges may still apply.',
                  },
                ),
              ),
              Identification: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 35, {
                    expected: 'a string of at most 35 characters',
                  }),
                ).annotate({
                  description:
                    'Unique and unambiguous identification of a  Tier Band for a overdraft product.',
                }),
              ),
              Notes: Schema.optionalKey(
                Schema.Array(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 2000, {
                      expected: 'a string of at most 2000 characters',
                    }),
                  ).annotate({ description: 'maxLength 2000 text' }),
                ).annotate({
                  description:
                    'Optional additional notes to supplement the overdraft Tier Band Set details',
                }),
              ),
              OverdraftFeesCharges: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    OverdraftFeeChargeCap: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          CappingPeriod: Schema.optionalKey(
                            Schema.Literals([
                              'Day',
                              'Half Year',
                              'Month',
                              'Quarter',
                              'Week',
                              'Year',
                            ]).annotate({
                              description:
                                'Period e.g. day, week, month etc. for which the fee/charge is capped',
                            }),
                          ),
                          FeeCapAmount: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                            ).annotate({ description: 'Cap amount charged for a fee/charge' }),
                          ),
                          FeeCapOccurrence: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ).annotate({
                              description:
                                'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                            }),
                          ),
                          FeeType: Schema.Array(
                            Schema.Literals([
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
                            ]).annotate({ description: 'Overdraft fee type' }),
                          )
                            .check(Schema.isMinLength(1))
                            .annotate({ description: 'Fee/charge type which is being capped' }),
                          MinMaxType: Schema.Literals(['Minimum', 'Maximum']).annotate({
                            description: 'Min Max type',
                          }),
                          Notes: Schema.optionalKey(
                            Schema.Array(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 2000, {
                                  expected: 'a string of at most 2000 characters',
                                }),
                              ).annotate({ description: 'maxLength 2000 text' }),
                            ).annotate({
                              description: 'Notes related to Overdraft fee charge cap',
                            }),
                          ),
                          OtherFeeType: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                Code: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(/^\w{0,4}$/),
                                    Schema.makeFilter((input) => [...input].length >= 0, {
                                      expected: 'a string of at least 0 characters',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 4, {
                                      expected: 'a string of at most 4 characters',
                                    }),
                                  ).annotate({
                                    description:
                                      'The four letter Mnemonic used within an XML file to identify a code',
                                  }),
                                ),
                                Description: Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 350, {
                                    expected: 'a string of at most 350 characters',
                                  }),
                                ).annotate({
                                  description: 'Description to describe the purpose of the code',
                                }),
                                Name: Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 70, {
                                    expected: 'a string of at most 70 characters',
                                  }),
                                ).annotate({ description: 'Long name associated with the code' }),
                              }).annotate({
                                description:
                                  'Other fee type code which is not available in the standard code set',
                              }),
                            ).annotate({
                              description:
                                'Other fee type code which is not available in the standard code set',
                            }),
                          ),
                        }).annotate({
                          description:
                            'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                        }),
                      ).annotate({
                        description:
                          'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                      }),
                    ),
                    OverdraftFeeChargeDetail: Schema.Array(
                      Schema.Struct({
                        ApplicationFrequency: Schema.Literals([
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
                        ]).annotate({
                          description:
                            'Frequency at which the overdraft charge is applied to the account',
                        }),
                        CalculationFrequency: Schema.optionalKey(
                          Schema.Literals([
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
                          ]).annotate({
                            description:
                              'How often is the overdraft fee/charge calculated for the account.',
                          }),
                        ),
                        FeeAmount: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                          ).annotate({
                            description:
                              'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                          }),
                        ),
                        FeeRate: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                          ).annotate({
                            description:
                              'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                          }),
                        ),
                        FeeRateType: Schema.optionalKey(
                          Schema.Literals(['Gross', 'Other']).annotate({
                            description:
                              'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                          }),
                        ),
                        FeeType: Schema.Literals([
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
                        ]).annotate({ description: 'Overdraft fee type' }),
                        IncrementalBorrowingAmount: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                          ).annotate({
                            description:
                              'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                          }),
                        ),
                        NegotiableIndicator: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Indicates whether fee and charges are negotiable',
                          }),
                        ),
                        Notes: Schema.optionalKey(
                          Schema.Array(
                            Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 1, {
                                expected: 'a string of at least 1 character',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 2000, {
                                expected: 'a string of at most 2000 characters',
                              }),
                            ).annotate({ description: 'maxLength 2000 text' }),
                          ).annotate({
                            description:
                              'Free text for capturing any other info related to Overdraft Fees Charge Details',
                          }),
                        ),
                        OtherApplicationFrequency: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              Code: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(/^\w{0,4}$/),
                                  Schema.makeFilter((input) => [...input].length >= 0, {
                                    expected: 'a string of at least 0 characters',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 4, {
                                    expected: 'a string of at most 4 characters',
                                  }),
                                ).annotate({
                                  description:
                                    'The four letter Mnemonic used within an XML file to identify a code',
                                }),
                              ),
                              Description: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 350, {
                                  expected: 'a string of at most 350 characters',
                                }),
                              ).annotate({
                                description: 'Description to describe the purpose of the code',
                              }),
                              Name: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 70, {
                                  expected: 'a string of at most 70 characters',
                                }),
                              ).annotate({ description: 'Long name associated with the code' }),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          )
                            .check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['Code', 'Description', 'Name'].includes(key),
                                ),
                              ),
                            )
                            .annotate({
                              description:
                                'Other application frequencies that are not available in the standard code list',
                            }),
                        ),
                        OtherCalculationFrequency: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              Code: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(/^\w{0,4}$/),
                                  Schema.makeFilter((input) => [...input].length >= 0, {
                                    expected: 'a string of at least 0 characters',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 4, {
                                    expected: 'a string of at most 4 characters',
                                  }),
                                ).annotate({
                                  description:
                                    'The four letter Mnemonic used within an XML file to identify a code',
                                }),
                              ),
                              Description: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 350, {
                                  expected: 'a string of at most 350 characters',
                                }),
                              ).annotate({
                                description: 'Description to describe the purpose of the code',
                              }),
                              Name: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 70, {
                                  expected: 'a string of at most 70 characters',
                                }),
                              ).annotate({ description: 'Long name associated with the code' }),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          )
                            .check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['Code', 'Description', 'Name'].includes(key),
                                ),
                              ),
                            )
                            .annotate({
                              description:
                                'Other calculation frequency which is not available in the standard code set.',
                            }),
                        ),
                        OtherFeeRateType: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              Code: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(/^\w{0,4}$/),
                                  Schema.makeFilter((input) => [...input].length >= 0, {
                                    expected: 'a string of at least 0 characters',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 4, {
                                    expected: 'a string of at most 4 characters',
                                  }),
                                ).annotate({
                                  description:
                                    'The four letter Mnemonic used within an XML file to identify a code',
                                }),
                              ),
                              Description: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 350, {
                                  expected: 'a string of at most 350 characters',
                                }),
                              ).annotate({
                                description: 'Description to describe the purpose of the code',
                              }),
                              Name: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 70, {
                                  expected: 'a string of at most 70 characters',
                                }),
                              ).annotate({ description: 'Long name associated with the code' }),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          )
                            .check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['Code', 'Description', 'Name'].includes(key),
                                ),
                              ),
                            )
                            .annotate({
                              description:
                                'Other fee rate type code which is not available in the standard code set',
                            }),
                        ),
                        OtherFeeType: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              Code: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(/^\w{0,4}$/),
                                  Schema.makeFilter((input) => [...input].length >= 0, {
                                    expected: 'a string of at least 0 characters',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 4, {
                                    expected: 'a string of at most 4 characters',
                                  }),
                                ).annotate({
                                  description:
                                    'The four letter Mnemonic used within an XML file to identify a code',
                                }),
                              ),
                              Description: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 350, {
                                  expected: 'a string of at most 350 characters',
                                }),
                              ).annotate({
                                description: 'Description to describe the purpose of the code',
                              }),
                              Name: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 70, {
                                  expected: 'a string of at most 70 characters',
                                }),
                              ).annotate({ description: 'Long name associated with the code' }),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          )
                            .check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['Code', 'Description', 'Name'].includes(key),
                                ),
                              ),
                            )
                            .annotate({
                              description:
                                'Other Fee type which is not available in the standard code set',
                            }),
                        ),
                        OverdraftControlIndicator: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                          }),
                        ),
                        OverdraftFeeChargeCap: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              CappingPeriod: Schema.optionalKey(
                                Schema.Literals([
                                  'Day',
                                  'Half Year',
                                  'Month',
                                  'Quarter',
                                  'Week',
                                  'Year',
                                ]).annotate({
                                  description:
                                    'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                }),
                              ),
                              FeeCapAmount: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                ).annotate({ description: 'Cap amount charged for a fee/charge' }),
                              ),
                              FeeCapOccurrence: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                }),
                              ),
                              FeeType: Schema.Array(
                                Schema.Literals([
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
                                ]).annotate({ description: 'Overdraft fee type' }),
                              )
                                .check(Schema.isMinLength(1))
                                .annotate({ description: 'Fee/charge type which is being capped' }),
                              MinMaxType: Schema.Literals(['Minimum', 'Maximum']).annotate({
                                description: 'Min Max type',
                              }),
                              Notes: Schema.optionalKey(
                                Schema.Array(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 2000, {
                                      expected: 'a string of at most 2000 characters',
                                    }),
                                  ).annotate({ description: 'maxLength 2000 text' }),
                                ).annotate({
                                  description: 'Notes related to Overdraft fee charge cap',
                                }),
                              ),
                              OtherFeeType: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    Code: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(/^\w{0,4}$/),
                                        Schema.makeFilter((input) => [...input].length >= 0, {
                                          expected: 'a string of at least 0 characters',
                                        }),
                                        Schema.makeFilter((input) => [...input].length <= 4, {
                                          expected: 'a string of at most 4 characters',
                                        }),
                                      ).annotate({
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Description: Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length >= 1, {
                                        expected: 'a string of at least 1 character',
                                      }),
                                      Schema.makeFilter((input) => [...input].length <= 350, {
                                        expected: 'a string of at most 350 characters',
                                      }),
                                    ).annotate({
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                    Name: Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length >= 1, {
                                        expected: 'a string of at least 1 character',
                                      }),
                                      Schema.makeFilter((input) => [...input].length <= 70, {
                                        expected: 'a string of at most 70 characters',
                                      }),
                                    ).annotate({
                                      description: 'Long name associated with the code',
                                    }),
                                  }).annotate({
                                    description:
                                      'Other fee type code which is not available in the standard code set',
                                  }),
                                ).annotate({
                                  description:
                                    'Other fee type code which is not available in the standard code set',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                            }),
                          ).annotate({
                            description:
                              'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                          }),
                        ),
                      }).annotate({ description: 'Details about the fees/charges' }),
                    )
                      .check(Schema.isMinLength(1))
                      .annotate({ description: 'Details about the fees/charges' }),
                  }).annotate({ description: 'Overdraft fees and charges details' }),
                ).annotate({ description: 'Overdraft fees and charges details' }),
              ),
              OverdraftTierBand: Schema.Array(
                Schema.Struct({
                  AgreementLengthMax: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({
                      description:
                        'Specifies the maximum length of a band for a fixed overdraft agreement',
                    }),
                  ),
                  AgreementLengthMin: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({
                      description:
                        'Specifies the minimum length of a band for a fixed overdraft agreement',
                    }),
                  ),
                  AgreementPeriod: Schema.optionalKey(
                    Schema.Literals([
                      'Day',
                      'Half Year',
                      'Month',
                      'Quarter',
                      'Week',
                      'Year',
                    ]).annotate({
                      description: 'Specifies the period of a fixed length overdraft agreement',
                    }),
                  ),
                  BankGuaranteedIndicator: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                    }),
                  ),
                  EAR: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                    ).annotate({
                      description:
                        'EAR means Effective Annual Rate and/or Equivalent Annual Rate (frequently\nused interchangeably), being the actual annual interest rate of an Overdraft.',
                    }),
                  ),
                  Identification: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 35, {
                        expected: 'a string of at most 35 characters',
                      }),
                    ).annotate({
                      description:
                        'Unique and unambiguous identification of a  Tier Band for a overdraft.',
                    }),
                  ),
                  Notes: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 2000, {
                          expected: 'a string of at most 2000 characters',
                        }),
                      ).annotate({ description: 'maxLength 2000 text' }),
                    ).annotate({
                      description: 'Optional additional notes to supplement the Tier/band details',
                    }),
                  ),
                  OverdraftFeesCharges: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        OverdraftFeeChargeCap: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              CappingPeriod: Schema.optionalKey(
                                Schema.Literals([
                                  'Day',
                                  'Half Year',
                                  'Month',
                                  'Quarter',
                                  'Week',
                                  'Year',
                                ]).annotate({
                                  description:
                                    'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                }),
                              ),
                              FeeCapAmount: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                ).annotate({ description: 'Cap amount charged for a fee/charge' }),
                              ),
                              FeeCapOccurrence: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                }),
                              ),
                              FeeType: Schema.Array(
                                Schema.Literals([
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
                                ]).annotate({ description: 'Overdraft fee type' }),
                              )
                                .check(Schema.isMinLength(1))
                                .annotate({ description: 'Fee/charge type which is being capped' }),
                              MinMaxType: Schema.Literals(['Minimum', 'Maximum']).annotate({
                                description: 'Min Max type',
                              }),
                              Notes: Schema.optionalKey(
                                Schema.Array(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 2000, {
                                      expected: 'a string of at most 2000 characters',
                                    }),
                                  ).annotate({ description: 'maxLength 2000 text' }),
                                ).annotate({
                                  description: 'Notes related to Overdraft fee charge cap',
                                }),
                              ),
                              OtherFeeType: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    Code: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(/^\w{0,4}$/),
                                        Schema.makeFilter((input) => [...input].length >= 0, {
                                          expected: 'a string of at least 0 characters',
                                        }),
                                        Schema.makeFilter((input) => [...input].length <= 4, {
                                          expected: 'a string of at most 4 characters',
                                        }),
                                      ).annotate({
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Description: Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length >= 1, {
                                        expected: 'a string of at least 1 character',
                                      }),
                                      Schema.makeFilter((input) => [...input].length <= 350, {
                                        expected: 'a string of at most 350 characters',
                                      }),
                                    ).annotate({
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                    Name: Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length >= 1, {
                                        expected: 'a string of at least 1 character',
                                      }),
                                      Schema.makeFilter((input) => [...input].length <= 70, {
                                        expected: 'a string of at most 70 characters',
                                      }),
                                    ).annotate({
                                      description: 'Long name associated with the code',
                                    }),
                                  }).annotate({
                                    description:
                                      'Other fee type code which is not available in the standard code set',
                                  }),
                                ).annotate({
                                  description:
                                    'Other fee type code which is not available in the standard code set',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                            }),
                          ).annotate({
                            description:
                              'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                          }),
                        ),
                        OverdraftFeeChargeDetail: Schema.Array(
                          Schema.Struct({
                            ApplicationFrequency: Schema.Literals([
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
                            ]).annotate({
                              description:
                                'Frequency at which the overdraft charge is applied to the account',
                            }),
                            CalculationFrequency: Schema.optionalKey(
                              Schema.Literals([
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
                              ]).annotate({
                                description:
                                  'How often is the overdraft fee/charge calculated for the account.',
                              }),
                            ),
                            FeeAmount: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                              ).annotate({
                                description:
                                  'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                              }),
                            ),
                            FeeRate: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                              ).annotate({
                                description:
                                  'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                              }),
                            ),
                            FeeRateType: Schema.optionalKey(
                              Schema.Literals(['Gross', 'Other']).annotate({
                                description:
                                  'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                              }),
                            ),
                            FeeType: Schema.Literals([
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
                            ]).annotate({ description: 'Overdraft fee type' }),
                            IncrementalBorrowingAmount: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                              ).annotate({
                                description:
                                  'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                              }),
                            ),
                            NegotiableIndicator: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Indicates whether fee and charges are negotiable',
                              }),
                            ),
                            Notes: Schema.optionalKey(
                              Schema.Array(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 2000, {
                                    expected: 'a string of at most 2000 characters',
                                  }),
                                ).annotate({ description: 'maxLength 2000 text' }),
                              ).annotate({
                                description:
                                  'Free text for capturing any other info related to Overdraft Fees Charge Details',
                              }),
                            ),
                            OtherApplicationFrequency: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  Code: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(/^\w{0,4}$/),
                                      Schema.makeFilter((input) => [...input].length >= 0, {
                                        expected: 'a string of at least 0 characters',
                                      }),
                                      Schema.makeFilter((input) => [...input].length <= 4, {
                                        expected: 'a string of at most 4 characters',
                                      }),
                                    ).annotate({
                                      description:
                                        'The four letter Mnemonic used within an XML file to identify a code',
                                    }),
                                  ),
                                  Description: Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 350, {
                                      expected: 'a string of at most 350 characters',
                                    }),
                                  ).annotate({
                                    description: 'Description to describe the purpose of the code',
                                  }),
                                  Name: Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 70, {
                                      expected: 'a string of at most 70 characters',
                                    }),
                                  ).annotate({ description: 'Long name associated with the code' }),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['Code', 'Description', 'Name'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Other application frequencies that are not available in the standard code list',
                                }),
                            ),
                            OtherCalculationFrequency: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  Code: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(/^\w{0,4}$/),
                                      Schema.makeFilter((input) => [...input].length >= 0, {
                                        expected: 'a string of at least 0 characters',
                                      }),
                                      Schema.makeFilter((input) => [...input].length <= 4, {
                                        expected: 'a string of at most 4 characters',
                                      }),
                                    ).annotate({
                                      description:
                                        'The four letter Mnemonic used within an XML file to identify a code',
                                    }),
                                  ),
                                  Description: Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 350, {
                                      expected: 'a string of at most 350 characters',
                                    }),
                                  ).annotate({
                                    description: 'Description to describe the purpose of the code',
                                  }),
                                  Name: Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 70, {
                                      expected: 'a string of at most 70 characters',
                                    }),
                                  ).annotate({ description: 'Long name associated with the code' }),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['Code', 'Description', 'Name'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Other calculation frequency which is not available in the standard code set.',
                                }),
                            ),
                            OtherFeeRateType: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  Code: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(/^\w{0,4}$/),
                                      Schema.makeFilter((input) => [...input].length >= 0, {
                                        expected: 'a string of at least 0 characters',
                                      }),
                                      Schema.makeFilter((input) => [...input].length <= 4, {
                                        expected: 'a string of at most 4 characters',
                                      }),
                                    ).annotate({
                                      description:
                                        'The four letter Mnemonic used within an XML file to identify a code',
                                    }),
                                  ),
                                  Description: Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 350, {
                                      expected: 'a string of at most 350 characters',
                                    }),
                                  ).annotate({
                                    description: 'Description to describe the purpose of the code',
                                  }),
                                  Name: Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 70, {
                                      expected: 'a string of at most 70 characters',
                                    }),
                                  ).annotate({ description: 'Long name associated with the code' }),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['Code', 'Description', 'Name'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Other fee rate type code which is not available in the standard code set',
                                }),
                            ),
                            OtherFeeType: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  Code: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(/^\w{0,4}$/),
                                      Schema.makeFilter((input) => [...input].length >= 0, {
                                        expected: 'a string of at least 0 characters',
                                      }),
                                      Schema.makeFilter((input) => [...input].length <= 4, {
                                        expected: 'a string of at most 4 characters',
                                      }),
                                    ).annotate({
                                      description:
                                        'The four letter Mnemonic used within an XML file to identify a code',
                                    }),
                                  ),
                                  Description: Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 350, {
                                      expected: 'a string of at most 350 characters',
                                    }),
                                  ).annotate({
                                    description: 'Description to describe the purpose of the code',
                                  }),
                                  Name: Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 70, {
                                      expected: 'a string of at most 70 characters',
                                    }),
                                  ).annotate({ description: 'Long name associated with the code' }),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['Code', 'Description', 'Name'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Other Fee type which is not available in the standard code set',
                                }),
                            ),
                            OverdraftControlIndicator: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                              }),
                            ),
                            OverdraftFeeChargeCap: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  CappingPeriod: Schema.optionalKey(
                                    Schema.Literals([
                                      'Day',
                                      'Half Year',
                                      'Month',
                                      'Quarter',
                                      'Week',
                                      'Year',
                                    ]).annotate({
                                      description:
                                        'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                    }),
                                  ),
                                  FeeCapAmount: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                    ).annotate({
                                      description: 'Cap amount charged for a fee/charge',
                                    }),
                                  ),
                                  FeeCapOccurrence: Schema.optionalKey(
                                    Schema.Number.check(
                                      Schema.isBetween({
                                        minimum: -3.4028234663852886e38,
                                        maximum: 3.4028234663852886e38,
                                      }),
                                    ).annotate({
                                      description:
                                        'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                    }),
                                  ),
                                  FeeType: Schema.Array(
                                    Schema.Literals([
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
                                    ]).annotate({ description: 'Overdraft fee type' }),
                                  )
                                    .check(Schema.isMinLength(1))
                                    .annotate({
                                      description: 'Fee/charge type which is being capped',
                                    }),
                                  MinMaxType: Schema.Literals(['Minimum', 'Maximum']).annotate({
                                    description: 'Min Max type',
                                  }),
                                  Notes: Schema.optionalKey(
                                    Schema.Array(
                                      Schema.String.check(
                                        Schema.makeFilter((input) => [...input].length >= 1, {
                                          expected: 'a string of at least 1 character',
                                        }),
                                        Schema.makeFilter((input) => [...input].length <= 2000, {
                                          expected: 'a string of at most 2000 characters',
                                        }),
                                      ).annotate({ description: 'maxLength 2000 text' }),
                                    ).annotate({
                                      description: 'Notes related to Overdraft fee charge cap',
                                    }),
                                  ),
                                  OtherFeeType: Schema.optionalKey(
                                    Schema.Array(
                                      Schema.Struct({
                                        Code: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(/^\w{0,4}$/),
                                            Schema.makeFilter((input) => [...input].length >= 0, {
                                              expected: 'a string of at least 0 characters',
                                            }),
                                            Schema.makeFilter((input) => [...input].length <= 4, {
                                              expected: 'a string of at most 4 characters',
                                            }),
                                          ).annotate({
                                            description:
                                              'The four letter Mnemonic used within an XML file to identify a code',
                                          }),
                                        ),
                                        Description: Schema.String.check(
                                          Schema.makeFilter((input) => [...input].length >= 1, {
                                            expected: 'a string of at least 1 character',
                                          }),
                                          Schema.makeFilter((input) => [...input].length <= 350, {
                                            expected: 'a string of at most 350 characters',
                                          }),
                                        ).annotate({
                                          description:
                                            'Description to describe the purpose of the code',
                                        }),
                                        Name: Schema.String.check(
                                          Schema.makeFilter((input) => [...input].length >= 1, {
                                            expected: 'a string of at least 1 character',
                                          }),
                                          Schema.makeFilter((input) => [...input].length <= 70, {
                                            expected: 'a string of at most 70 characters',
                                          }),
                                        ).annotate({
                                          description: 'Long name associated with the code',
                                        }),
                                      }).annotate({
                                        description:
                                          'Other fee type code which is not available in the standard code set',
                                      }),
                                    ).annotate({
                                      description:
                                        'Other fee type code which is not available in the standard code set',
                                    }),
                                  ),
                                }).annotate({
                                  description:
                                    'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                }),
                              ).annotate({
                                description:
                                  'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                              }),
                            ),
                          }).annotate({ description: 'Details about the fees/charges' }),
                        )
                          .check(Schema.isMinLength(1))
                          .annotate({ description: 'Details about the fees/charges' }),
                      }).annotate({ description: 'Overdraft fees and charges' }),
                    ).annotate({ description: 'Overdraft fees and charges' }),
                  ),
                  OverdraftInterestChargingCoverage: Schema.optionalKey(
                    Schema.Literals(['Banded', 'Tiered', 'Whole']).annotate({
                      description:
                        'Refers to which interest rate is applied when interests are tiered. For example, if an overdraft balance is £2k and the interest tiers are:- 0-£500 0.1%, 500-1000 0.2%, 1000-10000 0.5%, then the applicable interest rate could either be 0.5% of the entire balance (since the account balance sits in the top interest tier) or (0.1%*500)+(0.2%*500)+(0.5%*1000). In the 1st situation, we say the interest is applied to the ‘Whole’ of the account balance,  and in the 2nd that it is ‘Tiered’.',
                    }),
                  ),
                  RepresentativeAPR: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                    ).annotate({
                      description:
                        'An annual percentage rate (APR) is the annual rate charged for borrowing or earned through an investment. APR is expressed as a percentage that represents the actual yearly cost of funds over the term of a loan. This includes any fees or additional costs associated with the transaction but does not take compounding into account.',
                    }),
                  ),
                  TierValueMax: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                    ).annotate({ description: 'Maximum value of Overdraft Tier/Band' }),
                  ),
                  TierValueMin: Schema.String.check(
                    Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                  ).annotate({ description: 'Minimum value of Overdraft Tier/Band' }),
                }).annotate({
                  description: 'Provides overdraft details for a specific tier or band',
                }),
              )
                .check(Schema.isMinLength(1))
                .annotate({
                  description: 'Provides overdraft details for a specific tier or band',
                }),
              OverdraftType: Schema.optionalKey(
                Schema.Literals(['Committed', 'OnDemand']).annotate({
                  description:
                    "An overdraft can either be 'committed' which means that the facility cannot be withdrawn without reasonable notification before it's agreed end date, or 'on demand' which means that the financial institution can demand repayment at any point in time.",
                }),
              ),
              TierBandMethod: Schema.Literals(['Banded', 'Tiered', 'Whole']).annotate({
                description:
                  "The methodology of how overdraft is charged. It can be:\n'Whole'  Where the same charge/rate is applied to the entirety of the overdraft balance (where charges are applicable). \n'Tiered' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount tiers defined by the lending financial organisation\n'Banded' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount bands defined by a government organisation.",
              }),
            }).annotate({ description: 'Tier band set details' }),
          )
            .check(Schema.isMinLength(1))
            .annotate({ description: 'Tier band set details' }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['Notes', 'OverdraftTierBandSet'].includes(key)),
          ),
        )
        .annotate({ description: 'Borrowing details' }),
    ),
    ProductDetails: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          FeeFreeLength: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The length/duration of the fee free period' }),
          ),
          FeeFreeLengthPeriod: Schema.optionalKey(
            Schema.Literals(['Day', 'Half Year', 'Month', 'Quarter', 'Week', 'Year']).annotate({
              description:
                'The unit of period (days, weeks, months etc.) of the promotional length',
            }),
          ),
          Notes: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 2000, {
                  expected: 'a string of at most 2000 characters',
                }),
              ).annotate({ description: 'maxLength 2000 text' }),
            ).annotate({
              description: 'Optional additional notes to supplement the Core product details',
            }),
          ),
          Segment: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'ClientAccount',
                'Standard',
                'NonCommercialChaitiesClbSoc',
                'NonCommercialPublicAuthGovt',
                'Religious',
                'SectorSpecific',
                'Startup',
                'Switcher',
              ]).annotate({
                description:
                  'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\n\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to BCA products, they are segmented in relation to different markets that they wish to focus on. ',
              }),
            ).annotate({
              description:
                'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\n\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to BCA products, they are segmented in relation to different markets that they wish to focus on. ',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['FeeFreeLength', 'FeeFreeLengthPeriod', 'Notes', 'Segment'].includes(key),
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['CreditInterest', 'OtherFeesCharges', 'Overdraft', 'ProductDetails'].includes(key),
    ),
  ),
)

export type OBBCAData1 = Schema.Schema.Type<typeof OBBCAData1Schema>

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
]).annotate({ description: 'Balance type, in a coded form.' })

export type OBBalanceType1Code = Schema.Schema.Type<typeof OBBalanceType1CodeSchema>

export const OBBankTransactionCodeStructure1Schema = Schema.Struct({
  Code: Schema.String.annotate({ description: 'Specifies the family within a domain.' }),
  SubCode: Schema.String.annotate({
    description: 'Specifies the sub-product family within a specific family.',
  }),
}).annotate({
  description:
    'Set of elements used to fully identify the type of underlying transaction resulting in an entry.',
})

export type OBBankTransactionCodeStructure1 = Schema.Schema.Type<
  typeof OBBankTransactionCodeStructure1Schema
>

export const OBBeneficiaryType1CodeSchema = Schema.Literals(['Trusted', 'Ordinary']).annotate({
  description: 'Specifies the Beneficiary Type.',
})

export type OBBeneficiaryType1Code = Schema.Schema.Type<typeof OBBeneficiaryType1CodeSchema>

export const OBCashAccount50Schema = Schema.Struct({
  Identification: Identification0Schema,
  Name: Schema.optionalKey(Name0Schema),
  SchemeName: OBExternalAccountIdentification4CodeSchema,
  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
}).annotate({ description: 'Provides the details to identify the beneficiary account.' })

export type OBCashAccount50 = Schema.Schema.Type<typeof OBCashAccount50Schema>

export const PostCodeSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 16, {
    expected: 'a string of at most 16 characters',
  }),
).annotate({
  description:
    'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail.',
})

export type PostCode = Schema.Schema.Type<typeof PostCodeSchema>

export const StreetNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 70, {
    expected: 'a string of at most 70 characters',
  }),
).annotate({ description: 'Name of a street or thoroughfare.' })

export type StreetName = Schema.Schema.Type<typeof StreetNameSchema>

export const TownNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({
  description: 'Name of a built-up area, with defined boundaries, and a local government.',
})

export type TownName = Schema.Schema.Type<typeof TownNameSchema>

export const OBPostalAddress6Schema = Schema.Struct({
  AddressLine: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 70, {
          expected: 'a string of at most 70 characters',
        }),
      ).annotate({
        description:
          'Information that locates and identifies a specific address, as defined by postal services, presented in free format text.',
      }),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(7)),
  ),
  AddressType: Schema.optionalKey(OBAddressTypeCodeSchema),
  BuildingNumber: Schema.optionalKey(BuildingNumberSchema),
  Country: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Z]{2,2}$/)).annotate({
      description: 'Nation with its own government.',
    }),
  ),
  CountrySubDivision: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({
      description: 'Identifies a subdivision of a country such as state, region, county.',
    }),
  ),
  Department: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description: 'Identification of a division of a large organisation or building.',
    }),
  ),
  PostCode: Schema.optionalKey(PostCodeSchema),
  StreetName: Schema.optionalKey(StreetNameSchema),
  SubDepartment: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description: 'Identification of a sub-division of a large organisation or building.',
    }),
  ),
  TownName: Schema.optionalKey(TownNameSchema),
}).annotate({
  description:
    'Information that locates and identifies a specific address, as defined by postal services.',
})

export type OBPostalAddress6 = Schema.Schema.Type<typeof OBPostalAddress6Schema>

export const OBBranchAndFinancialInstitutionIdentification60Schema = Schema.Struct({
  Identification: Schema.optionalKey(Identification1Schema),
  Name: Schema.optionalKey(Name1Schema),
  PostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
  SchemeName: Schema.optionalKey(OBExternalFinancialInstitutionIdentification4CodeSchema),
}).annotate({
  description:
    'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
})

export type OBBranchAndFinancialInstitutionIdentification60 = Schema.Schema.Type<
  typeof OBBranchAndFinancialInstitutionIdentification60Schema
>

export const ReferenceSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({
  description:
    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
})

export type Reference = Schema.Schema.Type<typeof ReferenceSchema>

export const OBSupplementaryData1Schema = Schema.Struct({}).annotate({
  description:
    'Additional information that can not be captured in the structured fields and/or any other specific block.',
})

export type OBSupplementaryData1 = Schema.Schema.Type<typeof OBSupplementaryData1Schema>

export const OBBeneficiary5Schema = Schema.StructWithRest(
  Schema.Struct({
    AccountId: Schema.optionalKey(AccountIdSchema),
    BeneficiaryId: Schema.optionalKey(BeneficiaryIdSchema),
    BeneficiaryType: Schema.optionalKey(OBBeneficiaryType1CodeSchema),
    CreditorAccount: Schema.optionalKey(OBCashAccount50Schema),
    CreditorAgent: Schema.optionalKey(OBBranchAndFinancialInstitutionIdentification60Schema),
    Reference: Schema.optionalKey(ReferenceSchema),
    SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'AccountId',
        'BeneficiaryId',
        'BeneficiaryType',
        'CreditorAccount',
        'CreditorAgent',
        'Reference',
        'SupplementaryData',
      ].includes(key),
    ),
  ),
)

export type OBBeneficiary5 = Schema.Schema.Type<typeof OBBeneficiary5Schema>

export const OBBeneficiary5BasicSchema = Schema.StructWithRest(
  Schema.Struct({
    AccountId: Schema.optionalKey(AccountIdSchema),
    BeneficiaryId: Schema.optionalKey(BeneficiaryIdSchema),
    BeneficiaryType: Schema.optionalKey(OBBeneficiaryType1CodeSchema),
    Reference: Schema.optionalKey(ReferenceSchema),
    SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['AccountId', 'BeneficiaryId', 'BeneficiaryType', 'Reference', 'SupplementaryData'].includes(
        key,
      ),
    ),
  ),
)

export type OBBeneficiary5Basic = Schema.Schema.Type<typeof OBBeneficiary5BasicSchema>

export const OBBeneficiary5DetailSchema = Schema.StructWithRest(
  Schema.Struct({
    AccountId: Schema.optionalKey(AccountIdSchema),
    BeneficiaryId: Schema.optionalKey(BeneficiaryIdSchema),
    BeneficiaryType: Schema.optionalKey(OBBeneficiaryType1CodeSchema),
    CreditorAccount: OBCashAccount50Schema,
    CreditorAgent: Schema.optionalKey(OBBranchAndFinancialInstitutionIdentification60Schema),
    Reference: Schema.optionalKey(ReferenceSchema),
    SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'AccountId',
        'BeneficiaryId',
        'BeneficiaryType',
        'CreditorAccount',
        'CreditorAgent',
        'Reference',
        'SupplementaryData',
      ].includes(key),
    ),
  ),
)

export type OBBeneficiary5Detail = Schema.Schema.Type<typeof OBBeneficiary5DetailSchema>

export const OBBranchAndFinancialInstitutionIdentification51Schema = Schema.Struct({
  Identification: Identification1Schema,
  SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema,
}).annotate({
  description:
    'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
})

export type OBBranchAndFinancialInstitutionIdentification51 = Schema.Schema.Type<
  typeof OBBranchAndFinancialInstitutionIdentification51Schema
>

export const OBBranchAndFinancialInstitutionIdentification61Schema = Schema.Struct({
  Identification: Schema.optionalKey(Identification2Schema),
  Name: Schema.optionalKey(Name1Schema),
  PostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
  SchemeName: Schema.optionalKey(OBExternalFinancialInstitutionIdentification4CodeSchema),
}).annotate({ description: 'Financial institution servicing an account for the creditor.' })

export type OBBranchAndFinancialInstitutionIdentification61 = Schema.Schema.Type<
  typeof OBBranchAndFinancialInstitutionIdentification61Schema
>

export const OBBranchAndFinancialInstitutionIdentification62Schema = Schema.Struct({
  Identification: Schema.optionalKey(Identification2Schema),
  Name: Schema.optionalKey(Name1Schema),
  PostalAddress: Schema.optionalKey(OBPostalAddress6Schema),
  SchemeName: Schema.optionalKey(OBExternalFinancialInstitutionIdentification4CodeSchema),
}).annotate({ description: 'Financial institution servicing an account for the debtor.' })

export type OBBranchAndFinancialInstitutionIdentification62 = Schema.Schema.Type<
  typeof OBBranchAndFinancialInstitutionIdentification62Schema
>

export const OBCashAccount51Schema = Schema.Struct({
  Identification: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({ description: 'Beneficiary account identification.' }),
  Name: Schema.optionalKey(Name0Schema),
  SchemeName: OBExternalAccountIdentification4CodeSchema,
  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
}).annotate({ description: 'Provides the details to identify the beneficiary account.' })

export type OBCashAccount51 = Schema.Schema.Type<typeof OBCashAccount51Schema>

export const OBCashAccount60Schema = Schema.Struct({
  Identification: Schema.optionalKey(Identification0Schema),
  Name: Schema.optionalKey(Name0Schema),
  SchemeName: Schema.optionalKey(OBExternalAccountIdentification4CodeSchema),
  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
}).annotate({
  description:
    'Unambiguous identification of the account of the creditor, in the case of a debit transaction.',
})

export type OBCashAccount60 = Schema.Schema.Type<typeof OBCashAccount60Schema>

export const OBCashAccount61Schema = Schema.Struct({
  Identification: Schema.optionalKey(Identification0Schema),
  Name: Schema.optionalKey(Name0Schema),
  SchemeName: Schema.optionalKey(OBExternalAccountIdentification4CodeSchema),
  SecondaryIdentification: Schema.optionalKey(SecondaryIdentificationSchema),
}).annotate({
  description:
    'Unambiguous identification of the account of the debtor, in the case of a crebit transaction.',
})

export type OBCashAccount61 = Schema.Schema.Type<typeof OBCashAccount61Schema>

export const OBCreditDebitCode0Schema = Schema.Literals(['Credit', 'Debit']).annotate({
  description:
    'Indicates whether the amount is a credit or a debit. \nUsage: A zero amount is considered to be a credit amount.',
})

export type OBCreditDebitCode0 = Schema.Schema.Type<typeof OBCreditDebitCode0Schema>

export const OBCreditDebitCode1Schema = Schema.Literals(['Credit', 'Debit']).annotate({
  description: 'Indicates whether the transaction is a credit or a debit entry.',
})

export type OBCreditDebitCode1 = Schema.Schema.Type<typeof OBCreditDebitCode1Schema>

export const OBCreditDebitCode2Schema = Schema.Literals(['Credit', 'Debit']).annotate({
  description:
    'Indicates whether the balance is a credit or a debit balance. \nUsage: A zero balance is considered to be a credit balance.',
})

export type OBCreditDebitCode2 = Schema.Schema.Type<typeof OBCreditDebitCode2Schema>

export const OBCurrencyExchange5Schema = Schema.Struct({
  ContractIdentification: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({
      description: 'Unique identification to unambiguously identify the foreign exchange contract.',
    }),
  ),
  ExchangeRate: Schema.Number.annotate({
    description:
      'Factor used to convert an amount from one currency into another. This reflects the price at which one currency was bought with another currency.\nUsage: ExchangeRate expresses the ratio between UnitCurrency and QuotedCurrency (ExchangeRate = UnitCurrency/QuotedCurrency).',
  }),
  InstructedAmount: Schema.optionalKey(
    Schema.Struct({
      Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
      Currency: ActiveOrHistoricCurrencyCode1Schema,
    }).annotate({
      description:
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.',
    }),
  ),
  QuotationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Date and time at which an exchange rate is quoted.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    }),
  ),
  SourceCurrency: Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
    description: 'Currency from which an amount is to be converted in a currency conversion.',
  }),
  TargetCurrency: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
      description: 'Currency into which an amount is to be converted in a currency conversion.',
    }),
  ),
  UnitCurrency: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Z]{3,3}$/)).annotate({
      description:
        'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
    }),
  ),
}).annotate({ description: 'Set of elements used to provide details on the currency exchange.' })

export type OBCurrencyExchange5 = Schema.Schema.Type<typeof OBCurrencyExchange5Schema>

export const OBEntryStatus1CodeSchema = Schema.Literals(['Booked', 'Pending']).annotate({
  description: 'Status of a transaction entry on the books of the account servicer.',
})

export type OBEntryStatus1Code = Schema.Schema.Type<typeof OBEntryStatus1CodeSchema>

export const OBError1Schema = Schema.StructWithRest(
  Schema.Struct({
    ErrorCode: Schema.String.annotate({
      description: 'Low level textual error code, e.g., UK.OBIE.Field.Missing',
    }),
    Message: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        "A description of the error that occurred. e.g., 'A mandatory field isn't supplied' or 'RequestedExecutionDateTime must be in future'\nOBIE doesn't standardise this field",
    }),
    Path: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ).annotate({
        description:
          'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
      }),
    ),
    Url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'URL to help remediate the problem, or provide more information, or to API Reference, or help etc',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 1),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['ErrorCode', 'Message', 'Path', 'Url'].includes(key)),
  ),
)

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
    Errors: Schema.Array(OBError1Schema).check(Schema.isMinLength(1)),
    Id: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 40, {
          expected: 'a string of at most 40 characters',
        }),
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

export const OBExternalAccountRole1CodeSchema = Schema.String.annotate({
  description: 'A party’s role with respect to the related account.',
})

export type OBExternalAccountRole1Code = Schema.Schema.Type<typeof OBExternalAccountRole1CodeSchema>

export const OBExternalDirectDebitStatus1CodeSchema = Schema.Literals([
  'Active',
  'Inactive',
]).annotate({ description: 'Specifies the status of the direct debit in code form.' })

export type OBExternalDirectDebitStatus1Code = Schema.Schema.Type<
  typeof OBExternalDirectDebitStatus1CodeSchema
>

export const OBExternalLegalStructureType1CodeSchema = Schema.String.annotate({
  description: 'Legal standing of the party.',
})

export type OBExternalLegalStructureType1Code = Schema.Schema.Type<
  typeof OBExternalLegalStructureType1CodeSchema
>

export const OBExternalPartyType1CodeSchema = Schema.Literals([
  'Delegate',
  'Joint',
  'Sole',
]).annotate({ description: 'Party type, in a coded form.' })

export type OBExternalPartyType1Code = Schema.Schema.Type<typeof OBExternalPartyType1CodeSchema>

export const OBExternalScheduleType1CodeSchema = Schema.Literals(['Arrival', 'Execution']).annotate(
  { description: 'Specifies the scheduled payment date type requested' },
)

export type OBExternalScheduleType1Code = Schema.Schema.Type<
  typeof OBExternalScheduleType1CodeSchema
>

export const OBExternalStandingOrderStatus1CodeSchema = Schema.Literals([
  'Active',
  'Inactive',
]).annotate({ description: 'Specifies the status of the standing order in code form.' })

export type OBExternalStandingOrderStatus1Code = Schema.Schema.Type<
  typeof OBExternalStandingOrderStatus1CodeSchema
>

export const OBExternalStatementAmountType1CodeSchema = Schema.String.annotate({
  description: 'Amount type, in a coded form.',
})

export type OBExternalStatementAmountType1Code = Schema.Schema.Type<
  typeof OBExternalStatementAmountType1CodeSchema
>

export const OBExternalStatementBenefitType1CodeSchema = Schema.String.annotate({
  description: 'Benefit type, in a coded form.',
})

export type OBExternalStatementBenefitType1Code = Schema.Schema.Type<
  typeof OBExternalStatementBenefitType1CodeSchema
>

export const OBExternalStatementDateTimeType1CodeSchema = Schema.String.annotate({
  description: 'Date time type, in a coded form.',
})

export type OBExternalStatementDateTimeType1Code = Schema.Schema.Type<
  typeof OBExternalStatementDateTimeType1CodeSchema
>

export const OBExternalStatementFeeFrequency1CodeSchema = Schema.String.annotate({
  description: 'How frequently the fee is applied to the Account.',
})

export type OBExternalStatementFeeFrequency1Code = Schema.Schema.Type<
  typeof OBExternalStatementFeeFrequency1CodeSchema
>

export const OBExternalStatementFeeRateType1CodeSchema = Schema.String.annotate({
  description: 'Description that may be available for the statement fee rate type.',
})

export type OBExternalStatementFeeRateType1Code = Schema.Schema.Type<
  typeof OBExternalStatementFeeRateType1CodeSchema
>

export const OBExternalStatementFeeType1CodeSchema = Schema.String.annotate({
  description: 'Fee type, in a coded form.',
})

export type OBExternalStatementFeeType1Code = Schema.Schema.Type<
  typeof OBExternalStatementFeeType1CodeSchema
>

export const OBExternalStatementInterestFrequency1CodeSchema = Schema.String.annotate({
  description: 'Specifies the statement fee type requested',
})

export type OBExternalStatementInterestFrequency1Code = Schema.Schema.Type<
  typeof OBExternalStatementInterestFrequency1CodeSchema
>

export const OBExternalStatementInterestRateType1CodeSchema = Schema.String.annotate({
  description: 'Description that may be available for the statement Interest rate type.',
})

export type OBExternalStatementInterestRateType1Code = Schema.Schema.Type<
  typeof OBExternalStatementInterestRateType1CodeSchema
>

export const OBExternalStatementInterestType1CodeSchema = Schema.String.annotate({
  description: 'Interest amount type, in a coded form.',
})

export type OBExternalStatementInterestType1Code = Schema.Schema.Type<
  typeof OBExternalStatementInterestType1CodeSchema
>

export const OBExternalStatementRateType1CodeSchema = Schema.String.annotate({
  description: 'Statement rate type, in a coded form.',
})

export type OBExternalStatementRateType1Code = Schema.Schema.Type<
  typeof OBExternalStatementRateType1CodeSchema
>

export const OBExternalStatementType1CodeSchema = Schema.Literals([
  'AccountClosure',
  'AccountOpening',
  'Annual',
  'Interim',
  'RegularPeriodic',
]).annotate({ description: 'Statement type, in a coded form.' })

export type OBExternalStatementType1Code = Schema.Schema.Type<
  typeof OBExternalStatementType1CodeSchema
>

export const OBExternalStatementValueType1CodeSchema = Schema.String.annotate({
  description: 'Statement value type, in a coded form.',
})

export type OBExternalStatementValueType1Code = Schema.Schema.Type<
  typeof OBExternalStatementValueType1CodeSchema
>

export const OBMerchantDetails1Schema = Schema.Struct({
  MerchantCategoryCode: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 3, {
        expected: 'a string of at least 3 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 4, {
        expected: 'a string of at most 4 characters',
      }),
    ).annotate({
      description:
        'Category code conform to ISO 18245, related to the type of services or goods the merchant provides for the transaction.',
    }),
  ),
  MerchantName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 350, {
        expected: 'a string of at most 350 characters',
      }),
    ).annotate({ description: 'Name by which the merchant is known.' }),
  ),
}).annotate({ description: 'Details of the merchant involved in the transaction.' })

export type OBMerchantDetails1 = Schema.Schema.Type<typeof OBMerchantDetails1Schema>

export const OBPCAData1Schema = Schema.StructWithRest(
  Schema.Struct({
    CreditInterest: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          TierBandSet: Schema.Array(
            Schema.Struct({
              CalculationMethod: Schema.optionalKey(
                Schema.Literals(['Compound', 'SimpleInterest']).annotate({
                  description: 'Methods of calculating interest',
                }),
              ),
              Destination: Schema.optionalKey(
                Schema.Literals(['PayAway', 'SelfCredit']).annotate({
                  description:
                    'Describes whether accrued interest is payable only to the PCA or to another bank account',
                }),
              ),
              Notes: Schema.optionalKey(
                Schema.Array(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 2000, {
                      expected: 'a string of at most 2000 characters',
                    }),
                  ).annotate({ description: 'maxLength 2000 text' }),
                ).annotate({
                  description: 'Optional additional notes to supplement the Tier Band Set details',
                }),
              ),
              TierBand: Schema.Array(
                Schema.Struct({
                  AER: Schema.String.check(
                    Schema.isPattern(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                  ).annotate({
                    description:
                      'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \n\nRead more: Annual Equivalent Rate (AER) http://www.investopedia.com/terms/a/aer.asp#ixzz4gfR7IO1A',
                  }),
                  ApplicationFrequency: Schema.Literals([
                    'PerAcademicTerm',
                    'Daily',
                    'HalfYearly',
                    'Monthly',
                    'Other',
                    'Quarterly',
                    'PerStatementDate',
                    'Weekly',
                    'Yearly',
                  ]).annotate({
                    description:
                      "How often is interest applied to the PCA for this tier/band i.e. how often the financial institution pays accumulated interest to the customer's PCA.",
                  }),
                  BankInterestRate: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                    ).annotate({ description: 'Bank Interest for the PCA product' }),
                  ),
                  BankInterestRateType: Schema.optionalKey(
                    Schema.Literals(['LinkedBaseRate', 'Gross', 'Net', 'Other']).annotate({
                      description:
                        'Interest rate types, other than AER, which financial institutions may use to describe the annual interest rate payable to the PCA.',
                    }),
                  ),
                  CalculationFrequency: Schema.optionalKey(
                    Schema.Literals([
                      'PerAcademicTerm',
                      'Daily',
                      'HalfYearly',
                      'Monthly',
                      'Other',
                      'Quarterly',
                      'PerStatementDate',
                      'Weekly',
                      'Yearly',
                    ]).annotate({
                      description: 'How often is credit interest calculated for the account.',
                    }),
                  ),
                  DepositInterestAppliedCoverage: Schema.optionalKey(
                    Schema.Literals(['Tiered', 'Whole']).annotate({
                      description: 'Amount on which Interest applied.',
                    }),
                  ),
                  FixedVariableInterestRateType: Schema.Literals(['Fixed', 'Variable']).annotate({
                    description: 'Type of interest rate, Fixed or Variable',
                  }),
                  Identification: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 35, {
                        expected: 'a string of at most 35 characters',
                      }),
                    ).annotate({
                      description:
                        'Unique and unambiguous identification of a  Tier Band for a PCA.',
                    }),
                  ),
                  Notes: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 2000, {
                          expected: 'a string of at most 2000 characters',
                        }),
                      ).annotate({ description: 'maxLength 2000 text' }),
                    ).annotate({
                      description: 'Optional additional notes to supplement the Tier Band details',
                    }),
                  ),
                  OtherApplicationFrequency: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        Code: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^\w{0,4}$/),
                            Schema.makeFilter((input) => [...input].length >= 0, {
                              expected: 'a string of at least 0 characters',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 4, {
                              expected: 'a string of at most 4 characters',
                            }),
                          ).annotate({
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          }),
                        ),
                        Description: Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 350, {
                            expected: 'a string of at most 350 characters',
                          }),
                        ).annotate({
                          description: 'Description to describe the purpose of the code',
                        }),
                        Name: Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 70, {
                            expected: 'a string of at most 70 characters',
                          }),
                        ).annotate({ description: 'Long name associated with the code' }),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['Code', 'Description', 'Name'].includes(key),
                          ),
                        ),
                      )
                      .annotate({
                        description:
                          'Other application frequencies that are not available in the standard code list',
                      }),
                  ),
                  OtherBankInterestType: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        Code: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^\w{0,4}$/),
                            Schema.makeFilter((input) => [...input].length >= 0, {
                              expected: 'a string of at least 0 characters',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 4, {
                              expected: 'a string of at most 4 characters',
                            }),
                          ).annotate({
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          }),
                        ),
                        Description: Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 350, {
                            expected: 'a string of at most 350 characters',
                          }),
                        ).annotate({
                          description: 'Description to describe the purpose of the code',
                        }),
                        Name: Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 70, {
                            expected: 'a string of at most 70 characters',
                          }),
                        ).annotate({ description: 'Long name associated with the code' }),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['Code', 'Description', 'Name'].includes(key),
                          ),
                        ),
                      )
                      .annotate({
                        description:
                          'Other interest rate types which are not available in the standard code list',
                      }),
                  ),
                  OtherCalculationFrequency: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        Code: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^\w{0,4}$/),
                            Schema.makeFilter((input) => [...input].length >= 0, {
                              expected: 'a string of at least 0 characters',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 4, {
                              expected: 'a string of at most 4 characters',
                            }),
                          ).annotate({
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          }),
                        ),
                        Description: Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 350, {
                            expected: 'a string of at most 350 characters',
                          }),
                        ).annotate({
                          description: 'Description to describe the purpose of the code',
                        }),
                        Name: Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 70, {
                            expected: 'a string of at most 70 characters',
                          }),
                        ).annotate({ description: 'Long name associated with the code' }),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['Code', 'Description', 'Name'].includes(key),
                          ),
                        ),
                      )
                      .annotate({
                        description:
                          'Other calculation frequency which is not available in the standard code set.',
                      }),
                  ),
                  TierValueMaximum: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                    ).annotate({
                      description:
                        'Maximum deposit value for which the credit interest tier applies.',
                    }),
                  ),
                  TierValueMinimum: Schema.String.check(
                    Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                  ).annotate({
                    description:
                      'Minimum deposit value for which the credit interest tier applies.',
                  }),
                }).annotate({ description: 'Tier Band Details' }),
              )
                .check(Schema.isMinLength(1))
                .annotate({ description: 'Tier Band Details' }),
              TierBandMethod: Schema.Literals(['Tiered', 'Whole']).annotate({
                description:
                  'The methodology of how credit interest is charged. It can be:-\n\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n\n3. Whole\nThe same interest rate is applied irrespective of the PCA balance',
              }),
            }).annotate({
              description: 'The group of tiers or bands for which credit interest can be applied.',
            }),
          )
            .check(Schema.isMinLength(1))
            .annotate({
              description: 'The group of tiers or bands for which credit interest can be applied.',
            }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['TierBandSet'].includes(key)),
          ),
        )
        .annotate({
          description: 'Details about the interest that may be payable to the PCA account holders',
        }),
    ),
    OtherFeesCharges: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          FeeChargeCap: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                CappingPeriod: Schema.optionalKey(
                  Schema.Literals([
                    'AcademicTerm',
                    'Day',
                    'Half Year',
                    'Month',
                    'Quarter',
                    'Week',
                    'Year',
                  ]).annotate({
                    description:
                      'Period e.g. day, week, month etc. for which the fee/charge is capped',
                  }),
                ),
                FeeCapAmount: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                  ).annotate({
                    description:
                      'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                  }),
                ),
                FeeCapOccurrence: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                  ).annotate({
                    description:
                      'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                  }),
                ),
                FeeType: Schema.Array(
                  Schema.Literals([
                    'ServiceCAccountFee',
                    'ServiceCAccountFeeMonthly',
                    'ServiceCOther',
                    'Other',
                  ]).annotate({ description: 'Fee/charge type which is being capped' }),
                )
                  .check(Schema.isMinLength(1))
                  .annotate({ description: 'Fee/charge type which is being capped' }),
                MinMaxType: Schema.Literals(['Minimum', 'Maximum']).annotate({
                  description:
                    'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                }),
                Notes: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 2000, {
                        expected: 'a string of at most 2000 characters',
                      }),
                    ).annotate({ description: 'maxLength 2000 text' }),
                  ).annotate({
                    description: 'Free text for adding  extra details for fee charge cap',
                  }),
                ),
                OtherFeeType: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      Code: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(/^\w{0,4}$/),
                          Schema.makeFilter((input) => [...input].length >= 0, {
                            expected: 'a string of at least 0 characters',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 4, {
                            expected: 'a string of at most 4 characters',
                          }),
                        ).annotate({
                          description:
                            'The four letter Mnemonic used within an XML file to identify a code',
                        }),
                      ),
                      Description: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 350, {
                          expected: 'a string of at most 350 characters',
                        }),
                      ).annotate({
                        description: 'Description to describe the purpose of the code',
                      }),
                      Name: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 70, {
                          expected: 'a string of at most 70 characters',
                        }),
                      ).annotate({ description: 'Long name associated with the code' }),
                    }).annotate({
                      description:
                        'Other fee type code which is not available in the standard code set',
                    }),
                  ).annotate({
                    description:
                      'Other fee type code which is not available in the standard code set',
                  }),
                ),
              }).annotate({
                description:
                  'Details about any caps (maximum charges) that apply to a particular fee/charge',
              }),
            ).annotate({
              description:
                'Details about any caps (maximum charges) that apply to a particular fee/charge',
            }),
          ),
          FeeChargeDetail: Schema.Array(
            Schema.Struct({
              ApplicationFrequency: Schema.Literals([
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
              ]).annotate({
                description: 'How frequently the fee/charge is applied to the account',
              }),
              CalculationFrequency: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({ description: 'How frequently the fee/charge is calculated' }),
              ),
              FeeAmount: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)).annotate(
                  {
                    description:
                      'Fee Amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                  },
                ),
              ),
              FeeApplicableRange: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    MaximumAmount: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                      ).annotate({
                        description:
                          'Maximum Amount on which fee is applicable (where it is expressed as an amount)',
                      }),
                    ),
                    MaximumRate: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                      ).annotate({
                        description:
                          'Maximum rate on which fee/charge is applicable(where it is expressed as an rate)',
                      }),
                    ),
                    MinimumAmount: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                      ).annotate({
                        description:
                          'Minimum Amount on which fee/charge is applicable (where it is expressed as an amount)',
                      }),
                    ),
                    MinimumRate: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                      ).annotate({
                        description:
                          'Minimum rate on which fee/charge is applicable(where it is expressed as an rate)',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['MaximumAmount', 'MaximumRate', 'MinimumAmount', 'MinimumRate'].includes(
                          key,
                        ),
                      ),
                    ),
                  )
                  .annotate({
                    description: 'Range or amounts or rates for which the fee/charge applies',
                  }),
              ),
              FeeCategory: Schema.Literals(['Other', 'Servicing']).annotate({
                description: 'Categorisation of fees and charges into standard categories.',
              }),
              FeeChargeCap: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    CappingPeriod: Schema.optionalKey(
                      Schema.Literals([
                        'AcademicTerm',
                        'Day',
                        'Half Year',
                        'Month',
                        'Quarter',
                        'Week',
                        'Year',
                      ]).annotate({
                        description:
                          'Period e.g. day, week, month etc. for which the fee/charge is capped',
                      }),
                    ),
                    FeeCapAmount: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                      ).annotate({
                        description:
                          'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                      }),
                    ),
                    FeeCapOccurrence: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description:
                          'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                      }),
                    ),
                    FeeType: Schema.Array(
                      Schema.Literals([
                        'ServiceCAccountFee',
                        'ServiceCAccountFeeMonthly',
                        'ServiceCOther',
                        'Other',
                      ]).annotate({ description: 'Fee/charge type which is being capped' }),
                    )
                      .check(Schema.isMinLength(1))
                      .annotate({ description: 'Fee/charge type which is being capped' }),
                    MinMaxType: Schema.Literals(['Minimum', 'Maximum']).annotate({
                      description:
                        'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                    }),
                    Notes: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 2000, {
                            expected: 'a string of at most 2000 characters',
                          }),
                        ).annotate({ description: 'maxLength 2000 text' }),
                      ).annotate({
                        description: 'Free text for adding  extra details for fee charge cap',
                      }),
                    ),
                    OtherFeeType: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          Code: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(/^\w{0,4}$/),
                              Schema.makeFilter((input) => [...input].length >= 0, {
                                expected: 'a string of at least 0 characters',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 4, {
                                expected: 'a string of at most 4 characters',
                              }),
                            ).annotate({
                              description:
                                'The four letter Mnemonic used within an XML file to identify a code',
                            }),
                          ),
                          Description: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 350, {
                              expected: 'a string of at most 350 characters',
                            }),
                          ).annotate({
                            description: 'Description to describe the purpose of the code',
                          }),
                          Name: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 70, {
                              expected: 'a string of at most 70 characters',
                            }),
                          ).annotate({ description: 'Long name associated with the code' }),
                        }).annotate({
                          description:
                            'Other fee type code which is not available in the standard code set',
                        }),
                      ).annotate({
                        description:
                          'Other fee type code which is not available in the standard code set',
                      }),
                    ),
                  }).annotate({
                    description:
                      'Details about any caps (maximum charges) that apply to a particular fee/charge',
                  }),
                ).annotate({
                  description:
                    'Details about any caps (maximum charges) that apply to a particular fee/charge',
                }),
              ),
              FeeRate: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)).annotate({
                  description:
                    'Rate charged for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                }),
              ),
              FeeRateType: Schema.optionalKey(
                Schema.Literals(['LinkedBaseRate', 'Gross', 'Net', 'Other']).annotate({
                  description:
                    'Rate type for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                }),
              ),
              FeeType: Schema.Literals([
                'ServiceCAccountFee',
                'ServiceCAccountFeeMonthly',
                'ServiceCOther',
                'Other',
              ]).annotate({ description: 'Fee/Charge Type' }),
              Notes: Schema.optionalKey(
                Schema.Array(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 2000, {
                      expected: 'a string of at most 2000 characters',
                    }),
                  ).annotate({ description: 'maxLength 2000 text' }),
                ).annotate({
                  description: 'Optional additional notes to supplement the fee/charge details.',
                }),
              ),
              OtherApplicationFrequency: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    Code: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^\w{0,4}$/),
                        Schema.makeFilter((input) => [...input].length >= 0, {
                          expected: 'a string of at least 0 characters',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 4, {
                          expected: 'a string of at most 4 characters',
                        }),
                      ).annotate({
                        description:
                          'The four letter Mnemonic used within an XML file to identify a code',
                      }),
                    ),
                    Description: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({ description: 'Description to describe the purpose of the code' }),
                    Name: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 70, {
                        expected: 'a string of at most 70 characters',
                      }),
                    ).annotate({ description: 'Long name associated with the code' }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['Code', 'Description', 'Name'].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description:
                      'Other application frequencies not covered in the standard code list',
                  }),
              ),
              OtherCalculationFrequency: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    Code: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^\w{0,4}$/),
                        Schema.makeFilter((input) => [...input].length >= 0, {
                          expected: 'a string of at least 0 characters',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 4, {
                          expected: 'a string of at most 4 characters',
                        }),
                      ).annotate({
                        description:
                          'The four letter Mnemonic used within an XML file to identify a code',
                      }),
                    ),
                    Description: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({ description: 'Description to describe the purpose of the code' }),
                    Name: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 70, {
                        expected: 'a string of at most 70 characters',
                      }),
                    ).annotate({ description: 'Long name associated with the code' }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['Code', 'Description', 'Name'].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description:
                      'Other calculation frequency which is not available in standard code set.',
                  }),
              ),
              OtherFeeCategoryType: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    Code: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^\w{0,4}$/),
                        Schema.makeFilter((input) => [...input].length >= 0, {
                          expected: 'a string of at least 0 characters',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 4, {
                          expected: 'a string of at most 4 characters',
                        }),
                      ).annotate({
                        description:
                          'The four letter Mnemonic used within an XML file to identify a code',
                      }),
                    ),
                    Description: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({ description: 'Description to describe the purpose of the code' }),
                    Name: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 70, {
                        expected: 'a string of at most 70 characters',
                      }),
                    ).annotate({ description: 'Long name associated with the code' }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['Code', 'Description', 'Name'].includes(key),
                    ),
                  ),
                ),
              ),
              OtherFeeRateType: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    Code: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^\w{0,4}$/),
                        Schema.makeFilter((input) => [...input].length >= 0, {
                          expected: 'a string of at least 0 characters',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 4, {
                          expected: 'a string of at most 4 characters',
                        }),
                      ).annotate({
                        description:
                          'The four letter Mnemonic used within an XML file to identify a code',
                      }),
                    ),
                    Description: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({ description: 'Description to describe the purpose of the code' }),
                    Name: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 70, {
                        expected: 'a string of at most 70 characters',
                      }),
                    ).annotate({ description: 'Long name associated with the code' }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['Code', 'Description', 'Name'].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description:
                      'Other fee rate type which is not available in the standard code set',
                  }),
              ),
              OtherFeeType: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    Code: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^\w{0,4}$/),
                        Schema.makeFilter((input) => [...input].length >= 0, {
                          expected: 'a string of at least 0 characters',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 4, {
                          expected: 'a string of at most 4 characters',
                        }),
                      ).annotate({
                        description:
                          'The four letter Mnemonic used within an XML file to identify a code',
                      }),
                    ),
                    Description: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 350, {
                        expected: 'a string of at most 350 characters',
                      }),
                    ).annotate({ description: 'Description to describe the purpose of the code' }),
                    FeeCategory: Schema.Literals(['Other', 'Servicing']).annotate({
                      description: 'Categorisation of fees and charges into standard categories.',
                    }),
                    Name: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 70, {
                        expected: 'a string of at most 70 characters',
                      }),
                    ).annotate({ description: 'Long name associated with the code' }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['Code', 'Description', 'FeeCategory', 'Name'].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description:
                      'Other Fee/charge type which is not available in the standard code set',
                  }),
              ),
            }).annotate({ description: 'Other fees/charges details' }),
          )
            .check(Schema.isMinLength(1))
            .annotate({ description: 'Other fees/charges details' }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['FeeChargeCap', 'FeeChargeDetail'].includes(key)),
          ),
        )
        .annotate({
          description:
            'Contains details of fees and charges which are not associated with either borrowing or features/benefits',
        }),
    ),
    Overdraft: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          Notes: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 2000, {
                  expected: 'a string of at most 2000 characters',
                }),
              ).annotate({ description: 'maxLength 2000 text' }),
            ).annotate({ description: 'Associated Notes about the overdraft rates' }),
          ),
          OverdraftTierBandSet: Schema.Array(
            Schema.Struct({
              AuthorisedIndicator: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Indicates if the Overdraft is authorised (Y) or unauthorised (N)',
                }),
              ),
              BufferAmount: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)).annotate(
                  {
                    description:
                      'When a customer exceeds their credit limit, a financial institution will not charge the customer unauthorised overdraft charges if they do not exceed by more than the buffer amount. Note: Authorised overdraft charges may still apply.',
                  },
                ),
              ),
              Identification: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 35, {
                    expected: 'a string of at most 35 characters',
                  }),
                ).annotate({
                  description:
                    'Unique and unambiguous identification of a  Tier Band for a overdraft product.',
                }),
              ),
              Notes: Schema.optionalKey(
                Schema.Array(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 2000, {
                      expected: 'a string of at most 2000 characters',
                    }),
                  ).annotate({ description: 'maxLength 2000 text' }),
                ).annotate({
                  description:
                    'Optional additional notes to supplement the overdraft Tier Band Set details',
                }),
              ),
              OverdraftFeesCharges: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    OverdraftFeeChargeCap: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          CappingPeriod: Schema.optionalKey(
                            Schema.Literals([
                              'AcademicTerm',
                              'Day',
                              'Half Year',
                              'Month',
                              'Quarter',
                              'Week',
                              'Year',
                            ]).annotate({
                              description:
                                'Period e.g. day, week, month etc. for which the fee/charge is capped',
                            }),
                          ),
                          FeeCapAmount: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                            ).annotate({ description: 'Cap amount charged for a fee/charge' }),
                          ),
                          FeeCapOccurrence: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ).annotate({
                              description:
                                'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                            }),
                          ),
                          FeeType: Schema.Array(
                            Schema.Literals([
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
                            ]).annotate({ description: 'Overdraft fee type' }),
                          )
                            .check(Schema.isMinLength(1))
                            .annotate({ description: 'Fee/charge type which is being capped' }),
                          MinMaxType: Schema.Literals(['Minimum', 'Maximum']).annotate({
                            description:
                              'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                          }),
                          Notes: Schema.optionalKey(
                            Schema.Array(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 2000, {
                                  expected: 'a string of at most 2000 characters',
                                }),
                              ).annotate({ description: 'maxLength 2000 text' }),
                            ).annotate({
                              description: 'Notes related to Overdraft fee charge cap',
                            }),
                          ),
                          OtherFeeType: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                Code: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(/^\w{0,4}$/),
                                    Schema.makeFilter((input) => [...input].length >= 0, {
                                      expected: 'a string of at least 0 characters',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 4, {
                                      expected: 'a string of at most 4 characters',
                                    }),
                                  ).annotate({
                                    description:
                                      'The four letter Mnemonic used within an XML file to identify a code',
                                  }),
                                ),
                                Description: Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 350, {
                                    expected: 'a string of at most 350 characters',
                                  }),
                                ).annotate({
                                  description: 'Description to describe the purpose of the code',
                                }),
                                Name: Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 70, {
                                    expected: 'a string of at most 70 characters',
                                  }),
                                ).annotate({ description: 'Long name associated with the code' }),
                              }).annotate({
                                description:
                                  'Other fee type code which is not available in the standard code set',
                              }),
                            ).annotate({
                              description:
                                'Other fee type code which is not available in the standard code set',
                            }),
                          ),
                          OverdraftControlIndicator: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Specifies for the overdraft control feature/benefit',
                            }),
                          ),
                        }).annotate({
                          description:
                            'Details about any caps (maximum charges) that apply to a particular fee/charge',
                        }),
                      ).annotate({
                        description:
                          'Details about any caps (maximum charges) that apply to a particular fee/charge',
                      }),
                    ),
                    OverdraftFeeChargeDetail: Schema.Array(
                      Schema.Struct({
                        ApplicationFrequency: Schema.Literals([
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
                        ]).annotate({
                          description:
                            'Frequency at which the overdraft charge is applied to the account',
                        }),
                        CalculationFrequency: Schema.optionalKey(
                          Schema.Literals([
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
                          ]).annotate({
                            description:
                              'How often is the overdraft fee/charge calculated for the account.',
                          }),
                        ),
                        FeeAmount: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                          ).annotate({
                            description:
                              'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                          }),
                        ),
                        FeeRate: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                          ).annotate({
                            description:
                              'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                          }),
                        ),
                        FeeRateType: Schema.optionalKey(
                          Schema.Literals(['LinkedBaseRate', 'Gross', 'Net', 'Other']).annotate({
                            description:
                              'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                          }),
                        ),
                        FeeType: Schema.Literals([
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
                        ]).annotate({ description: 'Overdraft fee type' }),
                        IncrementalBorrowingAmount: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                          ).annotate({
                            description:
                              'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                          }),
                        ),
                        Notes: Schema.optionalKey(
                          Schema.Array(
                            Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 1, {
                                expected: 'a string of at least 1 character',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 2000, {
                                expected: 'a string of at most 2000 characters',
                              }),
                            ).annotate({ description: 'maxLength 2000 text' }),
                          ).annotate({
                            description:
                              'Free text for capturing any other info related to Overdraft Fees Charge Details',
                          }),
                        ),
                        OtherApplicationFrequency: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              Code: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(/^\w{0,4}$/),
                                  Schema.makeFilter((input) => [...input].length >= 0, {
                                    expected: 'a string of at least 0 characters',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 4, {
                                    expected: 'a string of at most 4 characters',
                                  }),
                                ).annotate({
                                  description:
                                    'The four letter Mnemonic used within an XML file to identify a code',
                                }),
                              ),
                              Description: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 350, {
                                  expected: 'a string of at most 350 characters',
                                }),
                              ).annotate({
                                description: 'Description to describe the purpose of the code',
                              }),
                              Name: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 70, {
                                  expected: 'a string of at most 70 characters',
                                }),
                              ).annotate({ description: 'Long name associated with the code' }),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          )
                            .check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['Code', 'Description', 'Name'].includes(key),
                                ),
                              ),
                            )
                            .annotate({
                              description:
                                'Other application frequencies that are not available in the standard code list',
                            }),
                        ),
                        OtherCalculationFrequency: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              Code: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(/^\w{0,4}$/),
                                  Schema.makeFilter((input) => [...input].length >= 0, {
                                    expected: 'a string of at least 0 characters',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 4, {
                                    expected: 'a string of at most 4 characters',
                                  }),
                                ).annotate({
                                  description:
                                    'The four letter Mnemonic used within an XML file to identify a code',
                                }),
                              ),
                              Description: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 350, {
                                  expected: 'a string of at most 350 characters',
                                }),
                              ).annotate({
                                description: 'Description to describe the purpose of the code',
                              }),
                              Name: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 70, {
                                  expected: 'a string of at most 70 characters',
                                }),
                              ).annotate({ description: 'Long name associated with the code' }),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          )
                            .check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['Code', 'Description', 'Name'].includes(key),
                                ),
                              ),
                            )
                            .annotate({
                              description:
                                'Other calculation frequency which is not available in the standard code set.',
                            }),
                        ),
                        OtherFeeRateType: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              Code: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(/^\w{0,4}$/),
                                  Schema.makeFilter((input) => [...input].length >= 0, {
                                    expected: 'a string of at least 0 characters',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 4, {
                                    expected: 'a string of at most 4 characters',
                                  }),
                                ).annotate({
                                  description:
                                    'The four letter Mnemonic used within an XML file to identify a code',
                                }),
                              ),
                              Description: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 350, {
                                  expected: 'a string of at most 350 characters',
                                }),
                              ).annotate({
                                description: 'Description to describe the purpose of the code',
                              }),
                              Name: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 70, {
                                  expected: 'a string of at most 70 characters',
                                }),
                              ).annotate({ description: 'Long name associated with the code' }),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          )
                            .check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['Code', 'Description', 'Name'].includes(key),
                                ),
                              ),
                            )
                            .annotate({
                              description:
                                'Other fee rate type code which is not available in the standard code set',
                            }),
                        ),
                        OtherFeeType: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              Code: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(/^\w{0,4}$/),
                                  Schema.makeFilter((input) => [...input].length >= 0, {
                                    expected: 'a string of at least 0 characters',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 4, {
                                    expected: 'a string of at most 4 characters',
                                  }),
                                ).annotate({
                                  description:
                                    'The four letter Mnemonic used within an XML file to identify a code',
                                }),
                              ),
                              Description: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 350, {
                                  expected: 'a string of at most 350 characters',
                                }),
                              ).annotate({
                                description: 'Description to describe the purpose of the code',
                              }),
                              Name: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 70, {
                                  expected: 'a string of at most 70 characters',
                                }),
                              ).annotate({ description: 'Long name associated with the code' }),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          )
                            .check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['Code', 'Description', 'Name'].includes(key),
                                ),
                              ),
                            )
                            .annotate({
                              description:
                                'Other Fee type which is not available in the standard code set',
                            }),
                        ),
                        OverdraftControlIndicator: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Specifies for the overdraft control feature/benefit',
                          }),
                        ),
                        OverdraftFeeChargeCap: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              CappingPeriod: Schema.optionalKey(
                                Schema.Literals([
                                  'AcademicTerm',
                                  'Day',
                                  'Half Year',
                                  'Month',
                                  'Quarter',
                                  'Week',
                                  'Year',
                                ]).annotate({
                                  description:
                                    'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                }),
                              ),
                              FeeCapAmount: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                ).annotate({ description: 'Cap amount charged for a fee/charge' }),
                              ),
                              FeeCapOccurrence: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                }),
                              ),
                              FeeType: Schema.Array(
                                Schema.Literals([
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
                                ]).annotate({ description: 'Overdraft fee type' }),
                              )
                                .check(Schema.isMinLength(1))
                                .annotate({ description: 'Fee/charge type which is being capped' }),
                              MinMaxType: Schema.Literals(['Minimum', 'Maximum']).annotate({
                                description:
                                  'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                              }),
                              Notes: Schema.optionalKey(
                                Schema.Array(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 2000, {
                                      expected: 'a string of at most 2000 characters',
                                    }),
                                  ).annotate({ description: 'maxLength 2000 text' }),
                                ).annotate({
                                  description: 'Notes related to Overdraft fee charge cap',
                                }),
                              ),
                              OtherFeeType: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    Code: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(/^\w{0,4}$/),
                                        Schema.makeFilter((input) => [...input].length >= 0, {
                                          expected: 'a string of at least 0 characters',
                                        }),
                                        Schema.makeFilter((input) => [...input].length <= 4, {
                                          expected: 'a string of at most 4 characters',
                                        }),
                                      ).annotate({
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Description: Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length >= 1, {
                                        expected: 'a string of at least 1 character',
                                      }),
                                      Schema.makeFilter((input) => [...input].length <= 350, {
                                        expected: 'a string of at most 350 characters',
                                      }),
                                    ).annotate({
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                    Name: Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length >= 1, {
                                        expected: 'a string of at least 1 character',
                                      }),
                                      Schema.makeFilter((input) => [...input].length <= 70, {
                                        expected: 'a string of at most 70 characters',
                                      }),
                                    ).annotate({
                                      description: 'Long name associated with the code',
                                    }),
                                  }).annotate({
                                    description:
                                      'Other fee type code which is not available in the standard code set',
                                  }),
                                ).annotate({
                                  description:
                                    'Other fee type code which is not available in the standard code set',
                                }),
                              ),
                              OverdraftControlIndicator: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'Specifies for the overdraft control feature/benefit',
                                }),
                              ),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          )
                            .check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'CappingPeriod',
                                    'FeeCapAmount',
                                    'FeeCapOccurrence',
                                    'FeeType',
                                    'MinMaxType',
                                    'Notes',
                                    'OtherFeeType',
                                    'OverdraftControlIndicator',
                                  ].includes(key),
                                ),
                              ),
                            )
                            .annotate({
                              description:
                                'Details about any caps (maximum charges) that apply to a particular fee/charge',
                            }),
                        ),
                      }).annotate({ description: 'Details about the fees/charges' }),
                    )
                      .check(Schema.isMinLength(1))
                      .annotate({ description: 'Details about the fees/charges' }),
                  }).annotate({ description: 'Overdraft fees and charges details' }),
                ).annotate({ description: 'Overdraft fees and charges details' }),
              ),
              OverdraftTierBand: Schema.Array(
                Schema.Struct({
                  BankGuaranteedIndicator: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Indicates that a bank provides the overdraft limit up to TierValueMIn to all customers automatically',
                    }),
                  ),
                  EAR: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                    ).annotate({
                      description:
                        'EAR means Effective Annual Rate and/or Equivalent Annual Rate (frequently\nused interchangeably), being the actual annual interest rate of an Overdraft.',
                    }),
                  ),
                  Identification: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 35, {
                        expected: 'a string of at most 35 characters',
                      }),
                    ).annotate({
                      description:
                        'Unique and unambiguous identification of a  Tier Band for a overdraft.',
                    }),
                  ),
                  Notes: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 2000, {
                          expected: 'a string of at most 2000 characters',
                        }),
                      ).annotate({ description: 'maxLength 2000 text' }),
                    ).annotate({
                      description: 'Optional additional notes to supplement the Tier/band details',
                    }),
                  ),
                  OverdraftFeesCharges: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        OverdraftFeeChargeCap: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              CappingPeriod: Schema.optionalKey(
                                Schema.Literals([
                                  'AcademicTerm',
                                  'Day',
                                  'Half Year',
                                  'Month',
                                  'Quarter',
                                  'Week',
                                  'Year',
                                ]).annotate({
                                  description:
                                    'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                }),
                              ),
                              FeeCapAmount: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                ).annotate({ description: 'Cap amount charged for a fee/charge' }),
                              ),
                              FeeCapOccurrence: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isBetween({
                                    minimum: -3.4028234663852886e38,
                                    maximum: 3.4028234663852886e38,
                                  }),
                                ).annotate({
                                  description:
                                    'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                }),
                              ),
                              FeeType: Schema.Array(
                                Schema.Literals([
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
                                ]).annotate({ description: 'Overdraft fee type' }),
                              )
                                .check(Schema.isMinLength(1))
                                .annotate({ description: 'Fee/charge type which is being capped' }),
                              MinMaxType: Schema.Literals(['Minimum', 'Maximum']).annotate({
                                description:
                                  'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                              }),
                              Notes: Schema.optionalKey(
                                Schema.Array(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 2000, {
                                      expected: 'a string of at most 2000 characters',
                                    }),
                                  ).annotate({ description: 'maxLength 2000 text' }),
                                ).annotate({
                                  description: 'Notes related to Overdraft fee charge cap',
                                }),
                              ),
                              OtherFeeType: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    Code: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(/^\w{0,4}$/),
                                        Schema.makeFilter((input) => [...input].length >= 0, {
                                          expected: 'a string of at least 0 characters',
                                        }),
                                        Schema.makeFilter((input) => [...input].length <= 4, {
                                          expected: 'a string of at most 4 characters',
                                        }),
                                      ).annotate({
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      }),
                                    ),
                                    Description: Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length >= 1, {
                                        expected: 'a string of at least 1 character',
                                      }),
                                      Schema.makeFilter((input) => [...input].length <= 350, {
                                        expected: 'a string of at most 350 characters',
                                      }),
                                    ).annotate({
                                      description:
                                        'Description to describe the purpose of the code',
                                    }),
                                    Name: Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length >= 1, {
                                        expected: 'a string of at least 1 character',
                                      }),
                                      Schema.makeFilter((input) => [...input].length <= 70, {
                                        expected: 'a string of at most 70 characters',
                                      }),
                                    ).annotate({
                                      description: 'Long name associated with the code',
                                    }),
                                  }).annotate({
                                    description:
                                      'Other fee type code which is not available in the standard code set',
                                  }),
                                ).annotate({
                                  description:
                                    'Other fee type code which is not available in the standard code set',
                                }),
                              ),
                              OverdraftControlIndicator: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'Specifies for the overdraft control feature/benefit',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Details about any caps (maximum charges) that apply to a particular fee/charge',
                            }),
                          ).annotate({
                            description:
                              'Details about any caps (maximum charges) that apply to a particular fee/charge',
                          }),
                        ),
                        OverdraftFeeChargeDetail: Schema.Array(
                          Schema.Struct({
                            ApplicationFrequency: Schema.Literals([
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
                            ]).annotate({
                              description:
                                'Frequency at which the overdraft charge is applied to the account',
                            }),
                            CalculationFrequency: Schema.optionalKey(
                              Schema.Literals([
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
                              ]).annotate({
                                description:
                                  'How often is the overdraft fee/charge calculated for the account.',
                              }),
                            ),
                            FeeAmount: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                              ).annotate({
                                description:
                                  'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                              }),
                            ),
                            FeeRate: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                              ).annotate({
                                description:
                                  'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                              }),
                            ),
                            FeeRateType: Schema.optionalKey(
                              Schema.Literals(['LinkedBaseRate', 'Gross', 'Net', 'Other']).annotate(
                                {
                                  description:
                                    'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                },
                              ),
                            ),
                            FeeType: Schema.Literals([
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
                            ]).annotate({ description: 'Overdraft fee type' }),
                            IncrementalBorrowingAmount: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                              ).annotate({
                                description:
                                  'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                              }),
                            ),
                            Notes: Schema.optionalKey(
                              Schema.Array(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 2000, {
                                    expected: 'a string of at most 2000 characters',
                                  }),
                                ).annotate({ description: 'maxLength 2000 text' }),
                              ).annotate({
                                description:
                                  'Free text for capturing any other info related to Overdraft Fees Charge Details',
                              }),
                            ),
                            OtherApplicationFrequency: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  Code: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(/^\w{0,4}$/),
                                      Schema.makeFilter((input) => [...input].length >= 0, {
                                        expected: 'a string of at least 0 characters',
                                      }),
                                      Schema.makeFilter((input) => [...input].length <= 4, {
                                        expected: 'a string of at most 4 characters',
                                      }),
                                    ).annotate({
                                      description:
                                        'The four letter Mnemonic used within an XML file to identify a code',
                                    }),
                                  ),
                                  Description: Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 350, {
                                      expected: 'a string of at most 350 characters',
                                    }),
                                  ).annotate({
                                    description: 'Description to describe the purpose of the code',
                                  }),
                                  Name: Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 70, {
                                      expected: 'a string of at most 70 characters',
                                    }),
                                  ).annotate({ description: 'Long name associated with the code' }),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['Code', 'Description', 'Name'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Other application frequencies that are not available in the standard code list',
                                }),
                            ),
                            OtherCalculationFrequency: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  Code: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(/^\w{0,4}$/),
                                      Schema.makeFilter((input) => [...input].length >= 0, {
                                        expected: 'a string of at least 0 characters',
                                      }),
                                      Schema.makeFilter((input) => [...input].length <= 4, {
                                        expected: 'a string of at most 4 characters',
                                      }),
                                    ).annotate({
                                      description:
                                        'The four letter Mnemonic used within an XML file to identify a code',
                                    }),
                                  ),
                                  Description: Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 350, {
                                      expected: 'a string of at most 350 characters',
                                    }),
                                  ).annotate({
                                    description: 'Description to describe the purpose of the code',
                                  }),
                                  Name: Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 70, {
                                      expected: 'a string of at most 70 characters',
                                    }),
                                  ).annotate({ description: 'Long name associated with the code' }),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['Code', 'Description', 'Name'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Other calculation frequency which is not available in the standard code set.',
                                }),
                            ),
                            OtherFeeRateType: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  Code: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(/^\w{0,4}$/),
                                      Schema.makeFilter((input) => [...input].length >= 0, {
                                        expected: 'a string of at least 0 characters',
                                      }),
                                      Schema.makeFilter((input) => [...input].length <= 4, {
                                        expected: 'a string of at most 4 characters',
                                      }),
                                    ).annotate({
                                      description:
                                        'The four letter Mnemonic used within an XML file to identify a code',
                                    }),
                                  ),
                                  Description: Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 350, {
                                      expected: 'a string of at most 350 characters',
                                    }),
                                  ).annotate({
                                    description: 'Description to describe the purpose of the code',
                                  }),
                                  Name: Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 70, {
                                      expected: 'a string of at most 70 characters',
                                    }),
                                  ).annotate({ description: 'Long name associated with the code' }),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['Code', 'Description', 'Name'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Other fee rate type code which is not available in the standard code set',
                                }),
                            ),
                            OtherFeeType: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  Code: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(/^\w{0,4}$/),
                                      Schema.makeFilter((input) => [...input].length >= 0, {
                                        expected: 'a string of at least 0 characters',
                                      }),
                                      Schema.makeFilter((input) => [...input].length <= 4, {
                                        expected: 'a string of at most 4 characters',
                                      }),
                                    ).annotate({
                                      description:
                                        'The four letter Mnemonic used within an XML file to identify a code',
                                    }),
                                  ),
                                  Description: Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 350, {
                                      expected: 'a string of at most 350 characters',
                                    }),
                                  ).annotate({
                                    description: 'Description to describe the purpose of the code',
                                  }),
                                  Name: Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 70, {
                                      expected: 'a string of at most 70 characters',
                                    }),
                                  ).annotate({ description: 'Long name associated with the code' }),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['Code', 'Description', 'Name'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Other Fee type which is not available in the standard code set',
                                }),
                            ),
                            OverdraftControlIndicator: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Specifies for the overdraft control feature/benefit',
                              }),
                            ),
                            OverdraftFeeChargeCap: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  CappingPeriod: Schema.optionalKey(
                                    Schema.Literals([
                                      'AcademicTerm',
                                      'Day',
                                      'Half Year',
                                      'Month',
                                      'Quarter',
                                      'Week',
                                      'Year',
                                    ]).annotate({
                                      description:
                                        'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                    }),
                                  ),
                                  FeeCapAmount: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                    ).annotate({
                                      description: 'Cap amount charged for a fee/charge',
                                    }),
                                  ),
                                  FeeCapOccurrence: Schema.optionalKey(
                                    Schema.Number.check(
                                      Schema.isBetween({
                                        minimum: -3.4028234663852886e38,
                                        maximum: 3.4028234663852886e38,
                                      }),
                                    ).annotate({
                                      description:
                                        'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                    }),
                                  ),
                                  FeeType: Schema.Array(
                                    Schema.Literals([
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
                                    ]).annotate({ description: 'Overdraft fee type' }),
                                  )
                                    .check(Schema.isMinLength(1))
                                    .annotate({
                                      description: 'Fee/charge type which is being capped',
                                    }),
                                  MinMaxType: Schema.Literals(['Minimum', 'Maximum']).annotate({
                                    description:
                                      'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                  }),
                                  Notes: Schema.optionalKey(
                                    Schema.Array(
                                      Schema.String.check(
                                        Schema.makeFilter((input) => [...input].length >= 1, {
                                          expected: 'a string of at least 1 character',
                                        }),
                                        Schema.makeFilter((input) => [...input].length <= 2000, {
                                          expected: 'a string of at most 2000 characters',
                                        }),
                                      ).annotate({ description: 'maxLength 2000 text' }),
                                    ).annotate({
                                      description: 'Notes related to Overdraft fee charge cap',
                                    }),
                                  ),
                                  OtherFeeType: Schema.optionalKey(
                                    Schema.Array(
                                      Schema.Struct({
                                        Code: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(/^\w{0,4}$/),
                                            Schema.makeFilter((input) => [...input].length >= 0, {
                                              expected: 'a string of at least 0 characters',
                                            }),
                                            Schema.makeFilter((input) => [...input].length <= 4, {
                                              expected: 'a string of at most 4 characters',
                                            }),
                                          ).annotate({
                                            description:
                                              'The four letter Mnemonic used within an XML file to identify a code',
                                          }),
                                        ),
                                        Description: Schema.String.check(
                                          Schema.makeFilter((input) => [...input].length >= 1, {
                                            expected: 'a string of at least 1 character',
                                          }),
                                          Schema.makeFilter((input) => [...input].length <= 350, {
                                            expected: 'a string of at most 350 characters',
                                          }),
                                        ).annotate({
                                          description:
                                            'Description to describe the purpose of the code',
                                        }),
                                        Name: Schema.String.check(
                                          Schema.makeFilter((input) => [...input].length >= 1, {
                                            expected: 'a string of at least 1 character',
                                          }),
                                          Schema.makeFilter((input) => [...input].length <= 70, {
                                            expected: 'a string of at most 70 characters',
                                          }),
                                        ).annotate({
                                          description: 'Long name associated with the code',
                                        }),
                                      }).annotate({
                                        description:
                                          'Other fee type code which is not available in the standard code set',
                                      }),
                                    ).annotate({
                                      description:
                                        'Other fee type code which is not available in the standard code set',
                                    }),
                                  ),
                                  OverdraftControlIndicator: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        'Specifies for the overdraft control feature/benefit',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      [
                                        'CappingPeriod',
                                        'FeeCapAmount',
                                        'FeeCapOccurrence',
                                        'FeeType',
                                        'MinMaxType',
                                        'Notes',
                                        'OtherFeeType',
                                        'OverdraftControlIndicator',
                                      ].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({
                                  description:
                                    'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                }),
                            ),
                          }).annotate({ description: 'Details about the fees/charges' }),
                        )
                          .check(Schema.isMinLength(1))
                          .annotate({ description: 'Details about the fees/charges' }),
                      }).annotate({ description: 'Overdraft fees and charges' }),
                    ).annotate({ description: 'Overdraft fees and charges' }),
                  ),
                  OverdraftInterestChargingCoverage: Schema.optionalKey(
                    Schema.Literals(['Tiered', 'Whole']).annotate({
                      description: 'Interest charged on whole amount or tiered/banded',
                    }),
                  ),
                  RepresentativeAPR: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                    ).annotate({
                      description:
                        'An annual percentage rate (APR) is the annual rate charged for borrowing or earned through an investment. APR is expressed as a percentage that represents the actual yearly cost of funds over the term of a loan. This includes any fees or additional costs associated with the transaction but does not take compounding into account.',
                    }),
                  ),
                  TierValueMax: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                    ).annotate({ description: 'Maximum value of Overdraft Tier/Band' }),
                  ),
                  TierValueMin: Schema.String.check(
                    Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                  ).annotate({ description: 'Minimum value of Overdraft Tier/Band' }),
                }).annotate({
                  description: 'Provides overdraft details for a specific tier or band',
                }),
              )
                .check(Schema.isMinLength(1))
                .annotate({
                  description: 'Provides overdraft details for a specific tier or band',
                }),
              OverdraftType: Schema.optionalKey(
                Schema.Literals(['Committed', 'OnDemand', 'Other']).annotate({
                  description:
                    "An overdraft can either be 'committed' which means that the facility cannot be withdrawn without reasonable notification before it's agreed end date, or 'on demand' which means that the financial institution can demand repayment at any point in time.",
                }),
              ),
              TierBandMethod: Schema.Literals(['Tiered', 'Whole', 'Banded']).annotate({
                description:
                  "The methodology of how overdraft is charged. It can be:\n'Whole'  Where the same charge/rate is applied to the entirety of the overdraft balance (where charges are applicable). \n'Tiered' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount tiers defined by the lending financial organisation\n'Banded' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount bands defined by a government organisation.",
              }),
            }).annotate({ description: 'Tier band set details' }),
          )
            .check(Schema.isMinLength(1))
            .annotate({ description: 'Tier band set details' }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['Notes', 'OverdraftTierBandSet'].includes(key)),
          ),
        )
        .annotate({ description: 'Details about Overdraft rates, fees & charges' }),
    ),
    ProductDetails: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          MonthlyMaximumCharge: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)).annotate({
              description:
                'The maximum relevant charges that could accrue as defined fully in Part 7 of the CMA order',
            }),
          ),
          Notes: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 2000, {
                  expected: 'a string of at most 2000 characters',
                }),
              ).annotate({ description: 'maxLength 2000 text' }),
            ).annotate({
              description: 'Optional additional notes to supplement the Core product details',
            }),
          ),
          Segment: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              ]).annotate({
                description:
                  'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\n\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to PCA products, they are segmented in relation to different markets that they wish to focus on. ',
              }),
            ).annotate({
              description:
                'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\n\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to PCA products, they are segmented in relation to different markets that they wish to focus on. ',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['MonthlyMaximumCharge', 'Notes', 'Segment'].includes(key),
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['CreditInterest', 'OtherFeesCharges', 'Overdraft', 'ProductDetails'].includes(key),
    ),
  ),
)

export type OBPCAData1 = Schema.Schema.Type<typeof OBPCAData1Schema>

export const PhoneNumber1Schema = Schema.String.check(
  Schema.isPattern(/\+[0-9]{1,3}-[0-9()+\-]{1,30}/),
).annotate({
  description:
    'Collection of information that identifies a mobile phone number, as defined by telecom services.',
})

export type PhoneNumber1 = Schema.Schema.Type<typeof PhoneNumber1Schema>

export const PartyIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 40, {
    expected: 'a string of at most 40 characters',
  }),
).annotate({
  description:
    'A unique and immutable identifier used to identify the customer resource. This identifier has no meaning to the account owner.',
})

export type PartyId = Schema.Schema.Type<typeof PartyIdSchema>

export const PartyNumberSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({ description: 'Number assigned by an agent to identify its customer.' })

export type PartyNumber = Schema.Schema.Type<typeof PartyNumberSchema>

export const PhoneNumber0Schema = Schema.String.check(
  Schema.isPattern(/\+[0-9]{1,3}-[0-9()+\-]{1,30}/),
).annotate({
  description:
    'Collection of information that identifies a phone number, as defined by telecom services.',
})

export type PhoneNumber0 = Schema.Schema.Type<typeof PhoneNumber0Schema>

export const OBPartyRelationships1Schema = Schema.Struct({
  Account: Schema.optionalKey(
    Schema.Struct({
      Id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 40, {
          expected: 'a string of at most 40 characters',
        }),
      ).annotate({
        description:
          'Unique identification as assigned by the ASPSP to uniquely identify the related resource.',
      }),
      Related: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'Absolute URI to the related resource.',
      }),
    }).annotate({ description: 'Relationship to the Account resource.' }),
  ),
}).annotate({ description: "The Party's relationships with other resources." })

export type OBPartyRelationships1 = Schema.Schema.Type<typeof OBPartyRelationships1Schema>

export const OBParty2Schema = Schema.StructWithRest(
  Schema.Struct({
    AccountRole: Schema.optionalKey(OBExternalAccountRole1CodeSchema),
    Address: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          AddressLine: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 70, {
                  expected: 'a string of at most 70 characters',
                }),
              ).annotate({
                description:
                  'Information that locates and identifies a specific address, as defined by postal services, that is presented in free format text.',
              }),
            ).check(Schema.isMinLength(0), Schema.isMaxLength(5)),
          ),
          AddressType: Schema.optionalKey(OBAddressTypeCodeSchema),
          BuildingNumber: Schema.optionalKey(BuildingNumberSchema),
          Country: CountryCodeSchema,
          CountrySubDivision: Schema.optionalKey(CountrySubDivisionSchema),
          PostCode: Schema.optionalKey(PostCodeSchema),
          StreetName: Schema.optionalKey(StreetNameSchema),
          TownName: Schema.optionalKey(TownNameSchema),
        }).annotate({ description: 'Postal address of a party.' }),
      ),
    ),
    BeneficialOwnership: Schema.optionalKey(Schema.Boolean),
    EmailAddress: Schema.optionalKey(EmailAddressSchema),
    FullLegalName: Schema.optionalKey(FullLegalNameSchema),
    LegalStructure: Schema.optionalKey(OBExternalLegalStructureType1CodeSchema),
    Mobile: Schema.optionalKey(PhoneNumber1Schema),
    Name: Schema.optionalKey(Name3Schema),
    PartyId: PartyIdSchema,
    PartyNumber: Schema.optionalKey(PartyNumberSchema),
    PartyType: Schema.optionalKey(OBExternalPartyType1CodeSchema),
    Phone: Schema.optionalKey(PhoneNumber0Schema),
    Relationships: Schema.optionalKey(OBPartyRelationships1Schema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'AccountRole',
        'Address',
        'BeneficialOwnership',
        'EmailAddress',
        'FullLegalName',
        'LegalStructure',
        'Mobile',
        'Name',
        'PartyId',
        'PartyNumber',
        'PartyType',
        'Phone',
        'Relationships',
      ].includes(key),
    ),
  ),
)

export type OBParty2 = Schema.Schema.Type<typeof OBParty2Schema>

export const OBRate10Schema = Schema.Number.annotate({
  description:
    'Rate charged for Statement Fee (where it is charged in terms of a rate rather than an amount)',
})

export type OBRate10 = Schema.Schema.Type<typeof OBRate10Schema>

export const OBRate11Schema = Schema.Number.annotate({
  description:
    'field representing a percentage (e.g. 0.05 represents 5% and 0.9525 represents 95.25%). Note the number of decimal places may vary.',
})

export type OBRate11 = Schema.Schema.Type<typeof OBRate11Schema>

export const OBReadAccount6Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.Struct({ Account: Schema.optionalKey(Schema.Array(OBAccount6Schema)) }),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBReadAccount6 = Schema.Schema.Type<typeof OBReadAccount6Schema>

export const OBReadBalance1Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.Struct({
      Balance: Schema.Array(
        Schema.Struct({
          AccountId: AccountIdSchema,
          Amount: Schema.Struct({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCode1Schema,
          }).annotate({ description: 'Amount of money of the cash balance.' }),
          CreditDebitIndicator: OBCreditDebitCode2Schema,
          CreditLine: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                Amount: Schema.optionalKey(
                  Schema.Struct({
                    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                    Currency: ActiveOrHistoricCurrencyCode1Schema,
                  }).annotate({ description: 'Amount of money of the credit line.' }),
                ),
                Included: Schema.Boolean.annotate({
                  description:
                    'Indicates whether or not the credit line is included in the balance of the account.\nUsage: If not present, credit line is not included in the balance amount of the account.',
                }),
                Type: Schema.optionalKey(
                  Schema.Literals([
                    'Available',
                    'Credit',
                    'Emergency',
                    'Pre-Agreed',
                    'Temporary',
                  ]).annotate({ description: 'Limit type, in a coded form.' }),
                ),
              }).annotate({
                description: 'Set of elements used to provide details on the credit line.',
              }),
            ),
          ),
          DateTime: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Indicates the date (and time) of the balance.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
          Type: OBBalanceType1CodeSchema,
        }).annotate({ description: 'Set of elements used to define the balance details.' }),
      ).check(Schema.isMinLength(1)),
    }),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBReadBalance1 = Schema.Schema.Type<typeof OBReadBalance1Schema>

export const OBReadBeneficiary5Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.Struct({ Beneficiary: Schema.optionalKey(Schema.Array(OBBeneficiary5Schema)) }),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBReadBeneficiary5 = Schema.Schema.Type<typeof OBReadBeneficiary5Schema>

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
  Schema.Struct({
    Data: Schema.Struct({
      ExpirationDateTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Specified date and time the permissions will expire.\nIf this is not populated, the permissions will be open ended.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ),
      Permissions: Schema.Array(
        Schema.Literals([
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
        }),
      ).check(Schema.isMinLength(1)),
      TransactionFromDateTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Specified start date and time for the transaction query period.\nIf this is not populated, the start date will be open ended, and data will be returned from the earliest available transaction.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ),
      TransactionToDateTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Specified end date and time for the transaction query period.\nIf this is not populated, the end date will be open ended, and data will be returned to the latest available transaction.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ),
    }),
    Risk: OBRisk2Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['Data', 'Risk'].includes(key))),
)

export type OBReadConsent1 = Schema.Schema.Type<typeof OBReadConsent1Schema>

export const OBReadConsentResponse1Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.Struct({
      ConsentId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description:
          'Unique identification as assigned to identify the account access consent resource.',
      }),
      CreationDateTime: CreationDateTimeSchema,
      ExpirationDateTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Specified date and time the permissions will expire.\nIf this is not populated, the permissions will be open ended.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ),
      Permissions: Schema.Array(
        Schema.Literals([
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
        }),
      ).check(Schema.isMinLength(1)),
      Status: Schema.Literals([
        'Authorised',
        'AwaitingAuthorisation',
        'Rejected',
        'Revoked',
      ]).annotate({ description: 'Specifies the status of consent resource in code form.' }),
      StatusUpdateDateTime: StatusUpdateDateTimeSchema,
      TransactionFromDateTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Specified start date and time for the transaction query period.\nIf this is not populated, the start date will be open ended, and data will be returned from the earliest available transaction.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ),
      TransactionToDateTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Specified end date and time for the transaction query period.\nIf this is not populated, the end date will be open ended, and data will be returned to the latest available transaction.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      ),
    }),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
    Risk: OBRisk2Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta', 'Risk'].includes(key)),
  ),
)

export type OBReadConsentResponse1 = Schema.Schema.Type<typeof OBReadConsentResponse1Schema>

export const StartDateTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'Date and time at which the statement period starts.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type StartDateTime = Schema.Schema.Type<typeof StartDateTimeSchema>

export const StatementIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 40, {
    expected: 'a string of at most 40 characters',
  }),
).annotate({
  description:
    'Unique identifier for the statement resource within an servicing institution. This identifier is both unique and immutable.',
})

export type StatementId = Schema.Schema.Type<typeof StatementIdSchema>

export const RateSchema = Schema.String.check(
  Schema.isPattern(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
).annotate({ description: 'Rate associated with the statement rate type.' })

export type Rate = Schema.Schema.Type<typeof RateSchema>

export const StatementReferenceSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({
  description:
    'Unique reference for the statement. This reference may be optionally populated if available.',
})

export type StatementReference = Schema.Schema.Type<typeof StatementReferenceSchema>

export const ValueSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 40, {
    expected: 'a string of at most 40 characters',
  }),
).annotate({ description: 'Value associated with the statement value type.' })

export type Value = Schema.Schema.Type<typeof ValueSchema>

export const OBStatement2Schema = Schema.StructWithRest(
  Schema.Struct({
    AccountId: AccountIdSchema,
    CreationDateTime: CreationDateTimeSchema,
    EndDateTime: EndDateTimeSchema,
    StartDateTime: StartDateTimeSchema,
    StatementAmount: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          Amount: OBActiveOrHistoricCurrencyAndAmount8Schema,
          CreditDebitIndicator: OBCreditDebitCode0Schema,
          Type: OBExternalStatementAmountType1CodeSchema,
        }).annotate({
          description:
            'Set of elements used to provide details of a generic amount for the statement resource.',
        }),
      ),
    ),
    StatementBenefit: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          Amount: OBActiveOrHistoricCurrencyAndAmount5Schema,
          Type: OBExternalStatementBenefitType1CodeSchema,
        }).annotate({
          description:
            'Set of elements used to provide details of a benefit or reward amount for the statement resource.',
        }),
      ),
    ),
    StatementDateTime: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          DateTime: DateTimeSchema,
          Type: OBExternalStatementDateTimeType1CodeSchema,
        }).annotate({
          description:
            'Set of elements used to provide details of a generic date time for the statement resource.',
        }),
      ),
    ),
    StatementDescription: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 500, {
            expected: 'a string of at most 500 characters',
          }),
        ).annotate({
          description: 'Other descriptions that may be available for the statement resource.',
        }),
      ),
    ),
    StatementFee: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          Amount: OBActiveOrHistoricCurrencyAndAmount6Schema,
          CreditDebitIndicator: OBCreditDebitCode0Schema,
          Description: Schema.optionalKey(Description1Schema),
          Frequency: Schema.optionalKey(OBExternalStatementFeeFrequency1CodeSchema),
          Rate: Schema.optionalKey(OBRate10Schema),
          RateType: Schema.optionalKey(OBExternalStatementFeeRateType1CodeSchema),
          Type: OBExternalStatementFeeType1CodeSchema,
        }).annotate({
          description:
            'Set of elements used to provide details of a fee for the statement resource.',
        }),
      ),
    ),
    StatementId: Schema.optionalKey(StatementIdSchema),
    StatementInterest: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          Amount: OBActiveOrHistoricCurrencyAndAmount7Schema,
          CreditDebitIndicator: OBCreditDebitCode0Schema,
          Description: Schema.optionalKey(Description2Schema),
          Frequency: Schema.optionalKey(OBExternalStatementInterestFrequency1CodeSchema),
          Rate: Schema.optionalKey(OBRate11Schema),
          RateType: Schema.optionalKey(OBExternalStatementInterestRateType1CodeSchema),
          Type: OBExternalStatementInterestType1CodeSchema,
        }).annotate({
          description:
            'Set of elements used to provide details of a generic interest amount related to the statement resource.',
        }),
      ),
    ),
    StatementRate: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({ Rate: RateSchema, Type: OBExternalStatementRateType1CodeSchema }).annotate({
          description:
            'Set of elements used to provide details of a generic rate related to the statement resource.',
        }),
      ),
    ),
    StatementReference: Schema.optionalKey(StatementReferenceSchema),
    StatementValue: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          Type: OBExternalStatementValueType1CodeSchema,
          Value: ValueSchema,
        }).annotate({
          description:
            'Set of elements used to provide details of a generic number value related to the statement resource.',
        }),
      ),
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
          'StatementAmount',
          'StatementBenefit',
          'StatementDateTime',
          'StatementDescription',
          'StatementFee',
          'StatementId',
          'StatementInterest',
          'StatementRate',
          'StatementReference',
          'StatementValue',
          'Type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Provides further details on a statement resource.' })

export type OBStatement2 = Schema.Schema.Type<typeof OBStatement2Schema>

export const OBReadDataStatement2Schema = Schema.StructWithRest(
  Schema.Struct({ Statement: Schema.optionalKey(Schema.Array(OBStatement2Schema)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['Statement'].includes(key))),
)

export type OBReadDataStatement2 = Schema.Schema.Type<typeof OBReadDataStatement2Schema>

export const OBTransactionCashBalanceSchema = Schema.StructWithRest(
  Schema.Struct({
    Amount: Schema.Struct({
      Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
      Currency: ActiveOrHistoricCurrencyCode1Schema,
    }).annotate({
      description:
        'Amount of money of the cash balance after a transaction entry is applied to the account..',
    }),
    CreditDebitIndicator: OBCreditDebitCode2Schema,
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

export const OBTransactionCardInstrument1Schema = Schema.StructWithRest(
  Schema.Struct({
    AuthorisationType: Schema.optionalKey(
      Schema.Literals(['ConsumerDevice', 'Contactless', 'None', 'PIN']).annotate({
        description: 'The card authorisation type.',
      }),
    ),
    CardSchemeName: Schema.Literals([
      'AmericanExpress',
      'Diners',
      'Discover',
      'MasterCard',
      'VISA',
    ]).annotate({ description: 'Name of the card scheme.' }),
    Identification: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 34, {
          expected: 'a string of at most 34 characters',
        }),
      ).annotate({
        description:
          'Identification assigned by an institution to identify the card instrument used in the transaction. This identification is known by the account owner, and may be masked.',
      }),
    ),
    Name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 70, {
          expected: 'a string of at most 70 characters',
        }),
      ).annotate({ description: 'Name of the cardholder using the card instrument.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['AuthorisationType', 'CardSchemeName', 'Identification', 'Name'].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'Set of elements to describe the card instrument used in the transaction.',
  })

export type OBTransactionCardInstrument1 = Schema.Schema.Type<
  typeof OBTransactionCardInstrument1Schema
>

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
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 35, {
          expected: 'a string of at most 35 characters',
        }),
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

export const TransactionIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 210, {
    expected: 'a string of at most 210 characters',
  }),
).annotate({
  description:
    'Unique identifier for the transaction within an servicing institution. This identifier is both unique and immutable.',
})

export type TransactionId = Schema.Schema.Type<typeof TransactionIdSchema>

export const TransactionInformationSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 500, {
    expected: 'a string of at most 500 characters',
  }),
).annotate({
  description:
    'Further details of the transaction. \nThis is the transaction narrative, which is unstructured text.',
})

export type TransactionInformation = Schema.Schema.Type<typeof TransactionInformationSchema>

export const OBTransactionMutability1CodeSchema = Schema.Literals([
  'Mutable',
  'Immutable',
]).annotate({ description: 'Specifies the Mutability of the Transaction record.' })

export type OBTransactionMutability1Code = Schema.Schema.Type<
  typeof OBTransactionMutability1CodeSchema
>

export const TransactionReferenceSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 210, {
    expected: 'a string of at most 210 characters',
  }),
).annotate({
  description:
    'Unique reference for the transaction. This reference is optionally populated, and may as an example be the FPID in the Faster Payments context.',
})

export type TransactionReference = Schema.Schema.Type<typeof TransactionReferenceSchema>

export const ValueDateTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'Date and time at which assets become available to the account owner in case of a credit entry, or cease to be available to the account owner in case of a debit transaction entry.\nUsage: If transaction entry status is pending and value date is present, then the value date refers to an expected/requested value date.\nFor transaction entries subject to availability/float and for which availability information is provided, the value date must not be used. In this case the availability component identifies the number of availability days.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type ValueDateTime = Schema.Schema.Type<typeof ValueDateTimeSchema>

export const OBTransaction6Schema = Schema.StructWithRest(
  Schema.Struct({
    AccountId: AccountIdSchema,
    AddressLine: Schema.optionalKey(AddressLineSchema),
    Amount: OBActiveOrHistoricCurrencyAndAmount9Schema,
    Balance: Schema.optionalKey(OBTransactionCashBalanceSchema),
    BankTransactionCode: Schema.optionalKey(OBBankTransactionCodeStructure1Schema),
    BookingDateTime: BookingDateTimeSchema,
    CardInstrument: Schema.optionalKey(OBTransactionCardInstrument1Schema),
    ChargeAmount: Schema.optionalKey(OBActiveOrHistoricCurrencyAndAmount10Schema),
    CreditDebitIndicator: OBCreditDebitCode1Schema,
    CreditorAccount: Schema.optionalKey(OBCashAccount60Schema),
    CreditorAgent: Schema.optionalKey(OBBranchAndFinancialInstitutionIdentification61Schema),
    CurrencyExchange: Schema.optionalKey(OBCurrencyExchange5Schema),
    DebtorAccount: Schema.optionalKey(OBCashAccount61Schema),
    DebtorAgent: Schema.optionalKey(OBBranchAndFinancialInstitutionIdentification62Schema),
    MerchantDetails: Schema.optionalKey(OBMerchantDetails1Schema),
    ProprietaryBankTransactionCode: Schema.optionalKey(
      ProprietaryBankTransactionCodeStructure1Schema,
    ),
    StatementReference: Schema.optionalKey(Schema.Array(StatementReferenceSchema)),
    Status: OBEntryStatus1CodeSchema,
    SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
    TransactionId: Schema.optionalKey(TransactionIdSchema),
    TransactionInformation: Schema.optionalKey(TransactionInformationSchema),
    TransactionMutability: Schema.optionalKey(OBTransactionMutability1CodeSchema),
    TransactionReference: Schema.optionalKey(TransactionReferenceSchema),
    ValueDateTime: Schema.optionalKey(ValueDateTimeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AccountId',
          'AddressLine',
          'Amount',
          'Balance',
          'BankTransactionCode',
          'BookingDateTime',
          'CardInstrument',
          'ChargeAmount',
          'CreditDebitIndicator',
          'CreditorAccount',
          'CreditorAgent',
          'CurrencyExchange',
          'DebtorAccount',
          'DebtorAgent',
          'MerchantDetails',
          'ProprietaryBankTransactionCode',
          'StatementReference',
          'Status',
          'SupplementaryData',
          'TransactionId',
          'TransactionInformation',
          'TransactionMutability',
          'TransactionReference',
          'ValueDateTime',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Provides further details on an entry in the report.' })

export type OBTransaction6 = Schema.Schema.Type<typeof OBTransaction6Schema>

export const OBReadDataTransaction6Schema = Schema.StructWithRest(
  Schema.Struct({ Transaction: Schema.optionalKey(Schema.Array(OBTransaction6Schema)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['Transaction'].includes(key))),
)

export type OBReadDataTransaction6 = Schema.Schema.Type<typeof OBReadDataTransaction6Schema>

export const PreviousPaymentDateTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'Date of most recent direct debit collection.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type PreviousPaymentDateTime = Schema.Schema.Type<typeof PreviousPaymentDateTimeSchema>

export const OBReadDirectDebit2Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.Struct({
      DirectDebit: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            AccountId: AccountIdSchema,
            DirectDebitId: Schema.optionalKey(DirectDebitIdSchema),
            DirectDebitStatusCode: Schema.optionalKey(OBExternalDirectDebitStatus1CodeSchema),
            Frequency: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Regularity with which direct debit instructions are to be created and processed.',
              }),
            ),
            MandateIdentification: MandateIdentificationSchema,
            Name: Name2Schema,
            PreviousPaymentAmount: Schema.optionalKey(OBActiveOrHistoricCurrencyAndAmount0Schema),
            PreviousPaymentDateTime: Schema.optionalKey(PreviousPaymentDateTimeSchema),
          }).annotate({ description: 'Account to or from which a cash entry is made.' }),
        ),
      ),
    }),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBReadDirectDebit2 = Schema.Schema.Type<typeof OBReadDirectDebit2Schema>

export const OBReadOffer1Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.Struct({
      Offer: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            AccountId: AccountIdSchema,
            Amount: Schema.optionalKey(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCode1Schema,
              }).annotate({ description: 'Amount of money associated with the offer type.' }),
            ),
            Description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 500, {
                  expected: 'a string of at most 500 characters',
                }),
              ).annotate({ description: 'Further details of the offer.' }),
            ),
            EndDateTime: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'Date and time at which the offer ends.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            Fee: Schema.optionalKey(
              Schema.Struct({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCode1Schema,
              }).annotate({ description: 'Fee associated with the offer type.' }),
            ),
            OfferId: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 40, {
                  expected: 'a string of at most 40 characters',
                }),
              ).annotate({
                description:
                  'A unique and immutable identifier used to identify the offer resource. This identifier has no meaning to the account owner.',
              }),
            ),
            OfferType: Schema.optionalKey(
              Schema.Literals([
                'BalanceTransfer',
                'LimitIncrease',
                'MoneyTransfer',
                'Other',
                'PromotionalRate',
              ]).annotate({ description: 'Offer type, in a coded form.' }),
            ),
            Rate: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)).annotate({
                description: 'Rate associated with the offer type.',
              }),
            ),
            StartDateTime: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'Date and time at which the offer starts.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            Term: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 500, {
                  expected: 'a string of at most 500 characters',
                }),
              ).annotate({ description: 'Further details of the term of the offer.' }),
            ),
            URL: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ).annotate({
                description:
                  'URL (Uniform Resource Locator) where documentation on the offer can be found',
              }),
            ),
            Value: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Value associated with the offer type.',
              }),
            ),
          }),
        ),
      ),
    }),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBReadOffer1 = Schema.Schema.Type<typeof OBReadOffer1Schema>

export const OBReadParty2Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.Struct({ Party: Schema.optionalKey(OBParty2Schema) }),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBReadParty2 = Schema.Schema.Type<typeof OBReadParty2Schema>

export const OBReadParty3Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.Struct({ Party: Schema.optionalKey(Schema.Array(OBParty2Schema)) }),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBReadParty3 = Schema.Schema.Type<typeof OBReadParty3Schema>

export const OBInterestCalculationMethod1CodeSchema = Schema.Literals([
  'ITCO',
  'ITOT',
  'ITSI',
]).annotate({ description: 'Methods of calculating interest' })

export type OBInterestCalculationMethod1Code = Schema.Schema.Type<
  typeof OBInterestCalculationMethod1CodeSchema
>

export const OBCodeMnemonicSchema = Schema.String.check(Schema.isPattern(/^\\w{0,4}$/)).annotate({
  description: 'The four letter Mnemonic used within an XML file to identify a code',
})

export type OBCodeMnemonic = Schema.Schema.Type<typeof OBCodeMnemonicSchema>

export const OBOtherCodeType10Schema = Schema.StructWithRest(
  Schema.Struct({
    Code: Schema.optionalKey(OBCodeMnemonicSchema),
    Description: Description3Schema,
    Name: Name4Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Code', 'Description', 'Name'].includes(key)),
  ),
)

export type OBOtherCodeType10 = Schema.Schema.Type<typeof OBOtherCodeType10Schema>

export const OBInterestFixedVariableType1CodeSchema = Schema.Literals(['INFI', 'INVA']).annotate({
  description: 'Type of interest rate, Fixed or Variable',
})

export type OBInterestFixedVariableType1Code = Schema.Schema.Type<
  typeof OBInterestFixedVariableType1CodeSchema
>

export const OBOtherCodeType11Schema = Schema.StructWithRest(
  Schema.Struct({
    Code: Schema.optionalKey(OBCodeMnemonicSchema),
    Description: Description3Schema,
    Name: Name4Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Code', 'Description', 'Name'].includes(key)),
    ),
  )
  .annotate({
    description: 'Other application frequencies that are not available in the standard code list',
  })

export type OBOtherCodeType11 = Schema.Schema.Type<typeof OBOtherCodeType11Schema>

export const OBOtherCodeType12Schema = Schema.StructWithRest(
  Schema.Struct({
    Code: Schema.optionalKey(OBCodeMnemonicSchema),
    Description: Description3Schema,
    Name: Name4Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Code', 'Description', 'Name'].includes(key)),
    ),
  )
  .annotate({
    description: 'Other calculation frequency which is not available in the standard code set.',
  })

export type OBOtherCodeType12 = Schema.Schema.Type<typeof OBOtherCodeType12Schema>

export const OBFeeFrequency1Code4Schema = Schema.Literals([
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
]).annotate({ description: 'Period e.g. day, week, month etc. for which the fee/charge is capped' })

export type OBFeeFrequency1Code4 = Schema.Schema.Type<typeof OBFeeFrequency1Code4Schema>

export const OBAmount14Schema = Schema.String.check(
  Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
).annotate({
  description:
    'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
})

export type OBAmount14 = Schema.Schema.Type<typeof OBAmount14Schema>

export const OBMinMaxType1CodeSchema = Schema.Literals(['FMMN', 'FMMX']).annotate({
  description: 'Min Max type',
})

export type OBMinMaxType1Code = Schema.Schema.Type<typeof OBMinMaxType1CodeSchema>

export const OBFeeFrequency1Code2Schema = Schema.Literals([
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
]).annotate({ description: 'How frequently the fee/charge is applied to the account' })

export type OBFeeFrequency1Code2 = Schema.Schema.Type<typeof OBFeeFrequency1Code2Schema>

export const OBFeeFrequency1Code3Schema = Schema.Literals([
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
]).annotate({ description: 'How frequently the fee/charge is calculated' })

export type OBFeeFrequency1Code3 = Schema.Schema.Type<typeof OBFeeFrequency1Code3Schema>

export const OBAmount13Schema = Schema.String.check(
  Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
).annotate({
  description:
    'Fee Amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
})

export type OBAmount13 = Schema.Schema.Type<typeof OBAmount13Schema>

export const OBRate112Schema = Schema.String.check(
  Schema.isPattern(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
).annotate({
  description:
    'Rate charged for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
})

export type OBRate112 = Schema.Schema.Type<typeof OBRate112Schema>

export const OBInterestRateType1Code1Schema = Schema.Literals([
  'INBB',
  'INFR',
  'INGR',
  'INLR',
  'INNE',
  'INOT',
]).annotate({
  description:
    'Rate type for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
})

export type OBInterestRateType1Code1 = Schema.Schema.Type<typeof OBInterestRateType1Code1Schema>

export const OBFeeType1CodeSchema = Schema.Literals([
  'FEPF',
  'FTOT',
  'FYAF',
  'FYAM',
  'FYAQ',
  'FYCP',
  'FYDB',
  'FYMI',
  'FYXX',
]).annotate({ description: 'Fee/Charge Type' })

export type OBFeeType1Code = Schema.Schema.Type<typeof OBFeeType1CodeSchema>

export const OBOtherCodeType16Schema = Schema.StructWithRest(
  Schema.Struct({
    Code: Schema.optionalKey(OBCodeMnemonicSchema),
    Description: Description3Schema,
    Name: Name4Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Code', 'Description', 'Name'].includes(key)),
    ),
  )
  .annotate({ description: 'Other application frequencies not covered in the standard code list' })

export type OBOtherCodeType16 = Schema.Schema.Type<typeof OBOtherCodeType16Schema>

export const OBOtherCodeType17Schema = Schema.StructWithRest(
  Schema.Struct({
    Code: Schema.optionalKey(OBCodeMnemonicSchema),
    Description: Description3Schema,
    Name: Name4Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Code', 'Description', 'Name'].includes(key)),
    ),
  )
  .annotate({
    description: 'Other calculation frequency which is not available in standard code set.',
  })

export type OBOtherCodeType17 = Schema.Schema.Type<typeof OBOtherCodeType17Schema>

export const OBOtherCodeType15Schema = Schema.StructWithRest(
  Schema.Struct({
    Code: Schema.optionalKey(OBCodeMnemonicSchema),
    Description: Description3Schema,
    Name: Name4Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Code', 'Description', 'Name'].includes(key)),
    ),
  )
  .annotate({ description: 'Other fee rate type which is not in the standard rate type list' })

export type OBOtherCodeType15 = Schema.Schema.Type<typeof OBOtherCodeType15Schema>

export const OBFeeCategory1CodeSchema = Schema.Literals(['FCOT', 'FCRE', 'FCSV']).annotate({
  description: 'Categorisation of fees and charges into standard categories.',
})

export type OBFeeCategory1Code = Schema.Schema.Type<typeof OBFeeCategory1CodeSchema>

export const OBOtherFeeChargeDetailTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    Code: Schema.optionalKey(OBCodeMnemonicSchema),
    Description: Description3Schema,
    FeeCategory: OBFeeCategory1CodeSchema,
    Name: Name4Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Code', 'Description', 'FeeCategory', 'Name'].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'Other Fee/charge type which is not available in the standard code set',
  })

export type OBOtherFeeChargeDetailType = Schema.Schema.Type<typeof OBOtherFeeChargeDetailTypeSchema>

export const OBPeriod1CodeSchema = Schema.Literals([
  'PACT',
  'PDAY',
  'PHYR',
  'PMTH',
  'PQTR',
  'PWEK',
  'PYER',
]).annotate({ description: 'Period e.g. day, week, month etc. for which the fee/charge is capped' })

export type OBPeriod1Code = Schema.Schema.Type<typeof OBPeriod1CodeSchema>

export const OBOtherCodeType18Schema = Schema.StructWithRest(
  Schema.Struct({
    Code: Schema.optionalKey(OBCodeMnemonicSchema),
    Description: Description3Schema,
    Name: Name4Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Code', 'Description', 'Name'].includes(key)),
    ),
  )
  .annotate({ description: 'Other fee rate type which is not available in the standard code set' })

export type OBOtherCodeType18 = Schema.Schema.Type<typeof OBOtherCodeType18Schema>

export const OBAmount10Schema = Schema.String.check(
  Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
).annotate({ description: 'Cap amount charged for a fee/charge' })

export type OBAmount10 = Schema.Schema.Type<typeof OBAmount10Schema>

export const OBFeeFrequency1Code0Schema = Schema.Literals([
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
]).annotate({ description: 'Frequency at which the overdraft charge is applied to the account' })

export type OBFeeFrequency1Code0 = Schema.Schema.Type<typeof OBFeeFrequency1Code0Schema>

export const OBFeeFrequency1Code1Schema = Schema.Literals([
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
]).annotate({ description: 'How often is the overdraft fee/charge calculated for the account.' })

export type OBFeeFrequency1Code1 = Schema.Schema.Type<typeof OBFeeFrequency1Code1Schema>

export const OBAmount12Schema = Schema.String.check(
  Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
).annotate({
  description:
    'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
})

export type OBAmount12 = Schema.Schema.Type<typeof OBAmount12Schema>

export const OBRate102Schema = Schema.String.check(
  Schema.isPattern(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
).annotate({
  description:
    'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
})

export type OBRate102 = Schema.Schema.Type<typeof OBRate102Schema>

export const OBInterestRateType1Code0Schema = Schema.Literals([
  'INBB',
  'INFR',
  'INGR',
  'INLR',
  'INNE',
  'INOT',
]).annotate({
  description:
    'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
})

export type OBInterestRateType1Code0 = Schema.Schema.Type<typeof OBInterestRateType1Code0Schema>

export const OBOverdraftFeeType1CodeSchema = Schema.Literals([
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
]).annotate({ description: 'Overdraft fee type' })

export type OBOverdraftFeeType1Code = Schema.Schema.Type<typeof OBOverdraftFeeType1CodeSchema>

export const OBAmount11Schema = Schema.String.check(
  Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
).annotate({
  description:
    'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
})

export type OBAmount11 = Schema.Schema.Type<typeof OBAmount11Schema>

export const OBOtherCodeType14Schema = Schema.StructWithRest(
  Schema.Struct({
    Code: Schema.optionalKey(OBCodeMnemonicSchema),
    Description: Description3Schema,
    Name: Name4Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Code', 'Description', 'Name'].includes(key)),
    ),
  )
  .annotate({
    description: 'Other fee rate type code which is not available in the standard code set',
  })

export type OBOtherCodeType14 = Schema.Schema.Type<typeof OBOtherCodeType14Schema>

export const OBOtherCodeType13Schema = Schema.StructWithRest(
  Schema.Struct({
    Code: Schema.optionalKey(OBCodeMnemonicSchema),
    Description: Description3Schema,
    Name: Name4Schema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Code', 'Description', 'Name'].includes(key)),
    ),
  )
  .annotate({ description: 'Other Fee type which is not available in the standard code set' })

export type OBOtherCodeType13 = Schema.Schema.Type<typeof OBOtherCodeType13Schema>

export const OBReadProduct2Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.Struct({
      Product: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            AccountId: AccountIdSchema,
            BCA: Schema.optionalKey(OBBCAData1Schema),
            MarketingStateId: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ).annotate({
                description: 'Unique and unambiguous identification of a  Product Marketing State.',
              }),
            ),
            OtherProductType: Schema.optionalKey(
              Schema.Struct({
                CreditInterest: Schema.optionalKey(
                  Schema.Struct({
                    TierBandSet: Schema.Array(
                      Schema.Struct({
                        CalculationMethod: Schema.optionalKey(
                          OBInterestCalculationMethod1CodeSchema,
                        ),
                        Destination: Schema.Literals(['INOT', 'INPA', 'INSC']).annotate({
                          description:
                            'Describes whether accrued interest is payable only to the BCA or to another bank account',
                        }),
                        Notes: Schema.optionalKey(
                          Schema.Array(
                            Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 1, {
                                expected: 'a string of at least 1 character',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 2000, {
                                expected: 'a string of at most 2000 characters',
                              }),
                            ).annotate({
                              description:
                                'Optional additional notes to supplement the Tier Band Set details',
                            }),
                          ),
                        ),
                        OtherCalculationMethod: Schema.optionalKey(OBOtherCodeType10Schema),
                        OtherDestination: Schema.optionalKey(OBOtherCodeType10Schema),
                        TierBand: Schema.Array(
                          Schema.Struct({
                            AER: Schema.String.check(
                              Schema.isPattern(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                            ).annotate({
                              description:
                                'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \nRead more: Annual Equivalent Rate (AER) http://www.investopedia.com/terms/a/aer.asp#ixzz4gfR7IO1A',
                            }),
                            ApplicationFrequency: Schema.Literals([
                              'FQAT',
                              'FQDY',
                              'FQHY',
                              'FQMY',
                              'FQOT',
                              'FQQY',
                              'FQSD',
                              'FQWY',
                              'FQYY',
                            ]).annotate({
                              description:
                                "How often is interest applied to the Product for this tier/band i.e. how often the financial institution pays accumulated interest to the customer's account.",
                            }),
                            BankInterestRate: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                              ).annotate({ description: 'Bank Interest for the product' }),
                            ),
                            BankInterestRateType: Schema.optionalKey(
                              Schema.Literals([
                                'INBB',
                                'INFR',
                                'INGR',
                                'INLR',
                                'INNE',
                                'INOT',
                              ]).annotate({
                                description:
                                  "Interest rate types, other than AER, which financial institutions may use to describe the annual interest rate payable to the account holder's account.",
                              }),
                            ),
                            CalculationFrequency: Schema.optionalKey(
                              Schema.Literals([
                                'FQAT',
                                'FQDY',
                                'FQHY',
                                'FQMY',
                                'FQOT',
                                'FQQY',
                                'FQSD',
                                'FQWY',
                                'FQYY',
                              ]).annotate({
                                description:
                                  'How often is credit interest calculated for the account.',
                              }),
                            ),
                            DepositInterestAppliedCoverage: Schema.optionalKey(
                              Schema.Literals(['INBA', 'INTI', 'INWH']).annotate({
                                description: 'Amount on which Interest applied.',
                              }),
                            ),
                            FixedVariableInterestRateType: OBInterestFixedVariableType1CodeSchema,
                            Identification: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 35, {
                                  expected: 'a string of at most 35 characters',
                                }),
                              ).annotate({
                                description:
                                  'Unique and unambiguous identification of a  Tier Band for the Product.',
                              }),
                            ),
                            Notes: Schema.optionalKey(
                              Schema.Array(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 2000, {
                                    expected: 'a string of at most 2000 characters',
                                  }),
                                ).annotate({
                                  description:
                                    'Optional additional notes to supplement the Tier Band details',
                                }),
                              ),
                            ),
                            OtherApplicationFrequency: Schema.optionalKey(OBOtherCodeType11Schema),
                            OtherBankInterestType: Schema.optionalKey(
                              Schema.Struct({
                                Code: Schema.optionalKey(OBCodeMnemonicSchema),
                                Description: Description3Schema,
                                Name: Name4Schema,
                              }).annotate({
                                description:
                                  'Other interest rate types which are not available in the standard code list',
                              }),
                            ),
                            OtherCalculationFrequency: Schema.optionalKey(OBOtherCodeType12Schema),
                            TierValueMaximum: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                              ).annotate({
                                description:
                                  'Maximum deposit value for which the credit interest tier applies.',
                              }),
                            ),
                            TierValueMinimum: Schema.String.check(
                              Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                            ).annotate({
                              description:
                                'Minimum deposit value for which the credit interest tier applies.',
                            }),
                          }).annotate({ description: 'Tier Band Details' }),
                        ).check(Schema.isMinLength(1)),
                        TierBandMethod: Schema.Literals(['INBA', 'INTI', 'INWH']).annotate({
                          description:
                            "The methodology of how credit interest is paid/applied. It can be:-\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n3. Whole\nThe same interest rate is applied irrespective of the product holder's account balance",
                        }),
                      }).annotate({
                        description:
                          'The group of tiers or bands for which credit interest can be applied.',
                      }),
                    ).check(Schema.isMinLength(1)),
                  }).annotate({
                    description:
                      'Details about the interest that may be payable to the Account holders',
                  }),
                ),
                Description: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 350, {
                    expected: 'a string of at most 350 characters',
                  }),
                ).annotate({
                  description: 'Description of the Product associated with the account',
                }),
                LoanInterest: Schema.optionalKey(
                  Schema.Struct({
                    LoanInterestTierBandSet: Schema.Array(
                      Schema.Struct({
                        CalculationMethod: OBInterestCalculationMethod1CodeSchema,
                        Identification: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 35, {
                              expected: 'a string of at most 35 characters',
                            }),
                          ).annotate({
                            description:
                              'Loan interest tierbandset identification. Used by  loan providers for internal use purpose.',
                          }),
                        ),
                        LoanInterestFeesCharges: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              LoanInterestFeeChargeCap: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    CappingPeriod: Schema.optionalKey(OBFeeFrequency1Code4Schema),
                                    FeeCapAmount: Schema.optionalKey(OBAmount14Schema),
                                    FeeCapOccurrence: Schema.optionalKey(Number1Schema),
                                    FeeType: Schema.Array(
                                      Schema.Literals([
                                        'FEPF',
                                        'FTOT',
                                        'FYAF',
                                        'FYAM',
                                        'FYAQ',
                                        'FYCP',
                                        'FYDB',
                                        'FYMI',
                                        'FYXX',
                                      ]).annotate({
                                        description: 'Fee/charge type which is being capped',
                                      }),
                                    ).check(Schema.isMinLength(1)),
                                    MinMaxType: OBMinMaxType1CodeSchema,
                                    Notes: Schema.optionalKey(
                                      Schema.Array(
                                        Schema.String.check(
                                          Schema.makeFilter((input) => [...input].length >= 1, {
                                            expected: 'a string of at least 1 character',
                                          }),
                                          Schema.makeFilter((input) => [...input].length <= 2000, {
                                            expected: 'a string of at most 2000 characters',
                                          }),
                                        ).annotate({
                                          description:
                                            'Free text for adding  extra details for fee charge cap',
                                        }),
                                      ),
                                    ),
                                    OtherFeeType: Schema.optionalKey(
                                      Schema.Array(
                                        Schema.Struct({
                                          Code: Schema.optionalKey(OBCodeMnemonicSchema),
                                          Description: Description3Schema,
                                          Name: Name4Schema,
                                        }).annotate({
                                          description:
                                            'Other fee type code which is not available in the standard code set',
                                        }),
                                      ),
                                    ),
                                  }).annotate({
                                    description:
                                      'Details about any caps (minimum/maximum charges) that apply to a particular fee/charge',
                                  }),
                                ),
                              ),
                              LoanInterestFeeChargeDetail: Schema.Array(
                                Schema.Struct({
                                  ApplicationFrequency: OBFeeFrequency1Code2Schema,
                                  CalculationFrequency: OBFeeFrequency1Code3Schema,
                                  FeeAmount: Schema.optionalKey(OBAmount13Schema),
                                  FeeRate: Schema.optionalKey(OBRate112Schema),
                                  FeeRateType: Schema.optionalKey(OBInterestRateType1Code1Schema),
                                  FeeType: OBFeeType1CodeSchema,
                                  NegotiableIndicator: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        'Fee/charge which is usually negotiable rather than a fixed amount',
                                    }),
                                  ),
                                  Notes: Schema.optionalKey(
                                    Schema.Array(
                                      Schema.String.check(
                                        Schema.makeFilter((input) => [...input].length >= 1, {
                                          expected: 'a string of at least 1 character',
                                        }),
                                        Schema.makeFilter((input) => [...input].length <= 2000, {
                                          expected: 'a string of at most 2000 characters',
                                        }),
                                      ).annotate({
                                        description:
                                          'Optional additional notes to supplement the fee/charge details.',
                                      }),
                                    ),
                                  ),
                                  OtherApplicationFrequency:
                                    Schema.optionalKey(OBOtherCodeType16Schema),
                                  OtherCalculationFrequency:
                                    Schema.optionalKey(OBOtherCodeType17Schema),
                                  OtherFeeRateType: Schema.optionalKey(OBOtherCodeType15Schema),
                                  OtherFeeType: Schema.optionalKey(
                                    OBOtherFeeChargeDetailTypeSchema,
                                  ),
                                }).annotate({ description: 'Other fees/charges details' }),
                              ).check(Schema.isMinLength(1)),
                            }).annotate({
                              description:
                                'Contains details of fees and charges which are not associated with either LoanRepayment or features/benefits',
                            }),
                          ),
                        ),
                        LoanInterestTierBand: Schema.Array(
                          Schema.Struct({
                            FixedVariableInterestRateType: OBInterestFixedVariableType1CodeSchema,
                            Identification: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 35, {
                                  expected: 'a string of at most 35 characters',
                                }),
                              ).annotate({
                                description:
                                  'Unique and unambiguous identification of a  Tier Band for a SME Loan.',
                              }),
                            ),
                            LoanInterestFeesCharges: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  LoanInterestFeeChargeCap: Schema.optionalKey(
                                    Schema.Array(
                                      Schema.Struct({
                                        CappingPeriod: Schema.optionalKey(
                                          OBFeeFrequency1Code4Schema,
                                        ),
                                        FeeCapAmount: Schema.optionalKey(OBAmount14Schema),
                                        FeeCapOccurrence: Schema.optionalKey(Number1Schema),
                                        FeeType: Schema.Array(
                                          Schema.Literals([
                                            'FEPF',
                                            'FTOT',
                                            'FYAF',
                                            'FYAM',
                                            'FYAQ',
                                            'FYCP',
                                            'FYDB',
                                            'FYMI',
                                            'FYXX',
                                          ]).annotate({
                                            description: 'Fee/charge type which is being capped',
                                          }),
                                        ).check(Schema.isMinLength(1)),
                                        MinMaxType: OBMinMaxType1CodeSchema,
                                        Notes: Schema.optionalKey(
                                          Schema.Array(
                                            Schema.String.check(
                                              Schema.makeFilter((input) => [...input].length >= 1, {
                                                expected: 'a string of at least 1 character',
                                              }),
                                              Schema.makeFilter(
                                                (input) => [...input].length <= 2000,
                                                { expected: 'a string of at most 2000 characters' },
                                              ),
                                            ).annotate({
                                              description:
                                                'Free text for adding  extra details for fee charge cap',
                                            }),
                                          ),
                                        ),
                                        OtherFeeType: Schema.optionalKey(
                                          Schema.Array(
                                            Schema.Struct({
                                              Code: Schema.optionalKey(OBCodeMnemonicSchema),
                                              Description: Description3Schema,
                                              Name: Name4Schema,
                                            }).annotate({
                                              description:
                                                'Other fee type code which is not available in the standard code set',
                                            }),
                                          ),
                                        ),
                                      }).annotate({
                                        description:
                                          'Details about any caps (minimum/maximum charges) that apply to a particular fee/charge',
                                      }),
                                    ),
                                  ),
                                  LoanInterestFeeChargeDetail: Schema.Array(
                                    Schema.Struct({
                                      ApplicationFrequency: OBFeeFrequency1Code2Schema,
                                      CalculationFrequency: OBFeeFrequency1Code3Schema,
                                      FeeAmount: Schema.optionalKey(OBAmount13Schema),
                                      FeeRate: Schema.optionalKey(OBRate112Schema),
                                      FeeRateType: Schema.optionalKey(
                                        OBInterestRateType1Code1Schema,
                                      ),
                                      FeeType: OBFeeType1CodeSchema,
                                      NegotiableIndicator: Schema.optionalKey(
                                        Schema.Boolean.annotate({
                                          description:
                                            'Fee/charge which is usually negotiable rather than a fixed amount',
                                        }),
                                      ),
                                      Notes: Schema.optionalKey(
                                        Schema.Array(
                                          Schema.String.check(
                                            Schema.makeFilter((input) => [...input].length >= 1, {
                                              expected: 'a string of at least 1 character',
                                            }),
                                            Schema.makeFilter(
                                              (input) => [...input].length <= 2000,
                                              { expected: 'a string of at most 2000 characters' },
                                            ),
                                          ).annotate({
                                            description:
                                              'Optional additional notes to supplement the fee/charge details.',
                                          }),
                                        ),
                                      ),
                                      OtherApplicationFrequency:
                                        Schema.optionalKey(OBOtherCodeType16Schema),
                                      OtherCalculationFrequency:
                                        Schema.optionalKey(OBOtherCodeType17Schema),
                                      OtherFeeRateType: Schema.optionalKey(OBOtherCodeType15Schema),
                                      OtherFeeType: Schema.optionalKey(
                                        OBOtherFeeChargeDetailTypeSchema,
                                      ),
                                    }).annotate({ description: 'Other fees/charges details' }),
                                  ).check(Schema.isMinLength(1)),
                                }).annotate({
                                  description:
                                    'Contains details of fees and charges which are not associated with either LoanRepayment or features/benefits',
                                }),
                              ),
                            ),
                            LoanProviderInterestRate: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                              ).annotate({
                                description: 'Loan provider Interest for the SME Loan product',
                              }),
                            ),
                            LoanProviderInterestRateType: Schema.optionalKey(
                              Schema.Literals([
                                'INBB',
                                'INFR',
                                'INGR',
                                'INLR',
                                'INNE',
                                'INOT',
                              ]).annotate({
                                description:
                                  'Interest rate types, other than APR, which financial institutions may use to describe the annual interest rate payable for the SME Loan.',
                              }),
                            ),
                            MaxTermPeriod: Schema.optionalKey(
                              Schema.Literals([
                                'PACT',
                                'PDAY',
                                'PHYR',
                                'PMTH',
                                'PQTR',
                                'PWEK',
                                'PYER',
                              ]).annotate({
                                description:
                                  'The unit of period (days, weeks, months etc.) of the Maximum Term',
                              }),
                            ),
                            MinTermPeriod: Schema.Literals([
                              'PACT',
                              'PDAY',
                              'PHYR',
                              'PMTH',
                              'PQTR',
                              'PWEK',
                              'PYER',
                            ]).annotate({
                              description:
                                'The unit of period (days, weeks, months etc.) of the Minimum Term',
                            }),
                            Notes: Schema.optionalKey(
                              Schema.Array(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 2000, {
                                    expected: 'a string of at most 2000 characters',
                                  }),
                                ).annotate({
                                  description:
                                    'Optional additional notes to supplement the Tier Band details',
                                }),
                              ),
                            ),
                            OtherLoanProviderInterestRateType: Schema.optionalKey(
                              Schema.Struct({
                                Code: Schema.optionalKey(OBCodeMnemonicSchema),
                                Description: Description3Schema,
                                Name: Name4Schema,
                              }).annotate({
                                description:
                                  'Other loan interest rate types which are not available in the standard code list',
                              }),
                            ),
                            RepAPR: Schema.String.check(
                              Schema.isPattern(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                            ).annotate({
                              description:
                                'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \nFor SME Loan, this APR is the representative APR which includes any account fees.',
                            }),
                            TierValueMaxTerm: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  'Maximum loan term for which the loan interest tier applies.',
                              }),
                            ),
                            TierValueMaximum: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                              ).annotate({
                                description:
                                  'Maximum loan value for which the loan interest tier applies.',
                              }),
                            ),
                            TierValueMinTerm: Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'Minimum loan term for which the loan interest tier applies.',
                            }),
                            TierValueMinimum: Schema.String.check(
                              Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                            ).annotate({
                              description:
                                'Minimum loan value for which the loan interest tier applies.',
                            }),
                          }).annotate({ description: 'Tier Band Details' }),
                        ).check(Schema.isMinLength(1)),
                        Notes: Schema.optionalKey(
                          Schema.Array(
                            Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 1, {
                                expected: 'a string of at least 1 character',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 2000, {
                                expected: 'a string of at most 2000 characters',
                              }),
                            ).annotate({
                              description:
                                'Optional additional notes to supplement the Tier Band Set details',
                            }),
                          ),
                        ),
                        OtherCalculationMethod: Schema.optionalKey(OBOtherCodeType10Schema),
                        TierBandMethod: Schema.Literals(['INBA', 'INTI', 'INWH']).annotate({
                          description:
                            'The methodology of how credit interest is charged. It can be:-\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n3. Whole\nThe same interest rate is applied irrespective of the SME Loan balance',
                        }),
                      }).annotate({
                        description:
                          'The group of tiers or bands for which debit interest can be applied.',
                      }),
                    ).check(Schema.isMinLength(1)),
                    Notes: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 2000, {
                            expected: 'a string of at most 2000 characters',
                          }),
                        ).annotate({
                          description: 'Optional additional notes to supplement the LoanInterest',
                        }),
                      ),
                    ),
                  }).annotate({
                    description:
                      'Details about the interest that may be payable to the SME Loan holders',
                  }),
                ),
                Name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 350, {
                    expected: 'a string of at most 350 characters',
                  }),
                ).annotate({ description: 'Long name associated with the product' }),
                OtherFeesCharges: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      FeeChargeCap: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            CappingPeriod: Schema.optionalKey(OBPeriod1CodeSchema),
                            FeeCapAmount: Schema.optionalKey(OBAmount14Schema),
                            FeeCapOccurrence: Schema.optionalKey(Number1Schema),
                            FeeType: Schema.Array(
                              Schema.Literals([
                                'FEPF',
                                'FTOT',
                                'FYAF',
                                'FYAM',
                                'FYAQ',
                                'FYCP',
                                'FYDB',
                                'FYMI',
                                'FYXX',
                              ]).annotate({ description: 'Fee/charge type which is being capped' }),
                            ).check(Schema.isMinLength(1)),
                            MinMaxType: OBMinMaxType1CodeSchema,
                            Notes: Schema.optionalKey(
                              Schema.Array(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 2000, {
                                    expected: 'a string of at most 2000 characters',
                                  }),
                                ).annotate({
                                  description:
                                    'Free text for adding  extra details for fee charge cap',
                                }),
                              ),
                            ),
                            OtherFeeType: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  Code: Schema.optionalKey(OBCodeMnemonicSchema),
                                  Description: Description3Schema,
                                  Name: Name4Schema,
                                }).annotate({
                                  description:
                                    'Other fee type code which is not available in the standard code set',
                                }),
                              ),
                            ),
                          }).annotate({
                            description:
                              'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                          }),
                        ),
                      ),
                      FeeChargeDetail: Schema.Array(
                        Schema.Struct({
                          ApplicationFrequency: OBFeeFrequency1Code2Schema,
                          CalculationFrequency: Schema.optionalKey(OBFeeFrequency1Code3Schema),
                          FeeAmount: Schema.optionalKey(OBAmount13Schema),
                          FeeApplicableRange: Schema.optionalKey(
                            Schema.Struct({
                              MaximumAmount: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                ).annotate({
                                  description:
                                    'Maximum Amount on which fee is applicable (where it is expressed as an amount)',
                                }),
                              ),
                              MaximumRate: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                                ).annotate({
                                  description:
                                    'Maximum rate on which fee/charge is applicable(where it is expressed as an rate)',
                                }),
                              ),
                              MinimumAmount: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                ).annotate({
                                  description:
                                    'Minimum Amount on which fee/charge is applicable (where it is expressed as an amount)',
                                }),
                              ),
                              MinimumRate: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                                ).annotate({
                                  description:
                                    'Minimum rate on which fee/charge is applicable(where it is expressed as an rate)',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Range or amounts or rates for which the fee/charge applies',
                            }),
                          ),
                          FeeCategory: OBFeeCategory1CodeSchema,
                          FeeChargeCap: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                CappingPeriod: Schema.optionalKey(OBPeriod1CodeSchema),
                                FeeCapAmount: Schema.optionalKey(OBAmount14Schema),
                                FeeCapOccurrence: Schema.optionalKey(Number1Schema),
                                FeeType: Schema.Array(
                                  Schema.Literals([
                                    'FEPF',
                                    'FTOT',
                                    'FYAF',
                                    'FYAM',
                                    'FYAQ',
                                    'FYCP',
                                    'FYDB',
                                    'FYMI',
                                    'FYXX',
                                  ]).annotate({
                                    description: 'Fee/charge type which is being capped',
                                  }),
                                ).check(Schema.isMinLength(1)),
                                MinMaxType: OBMinMaxType1CodeSchema,
                                Notes: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length >= 1, {
                                        expected: 'a string of at least 1 character',
                                      }),
                                      Schema.makeFilter((input) => [...input].length <= 2000, {
                                        expected: 'a string of at most 2000 characters',
                                      }),
                                    ).annotate({
                                      description:
                                        'Free text for adding  extra details for fee charge cap',
                                    }),
                                  ),
                                ),
                                OtherFeeType: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.Struct({
                                      Code: Schema.optionalKey(OBCodeMnemonicSchema),
                                      Description: Description3Schema,
                                      Name: Name4Schema,
                                    }).annotate({
                                      description:
                                        'Other fee type code which is not available in the standard code set',
                                    }),
                                  ),
                                ),
                              }).annotate({
                                description:
                                  'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                              }),
                            ),
                          ),
                          FeeRate: Schema.optionalKey(OBRate112Schema),
                          FeeRateType: Schema.optionalKey(OBInterestRateType1Code1Schema),
                          FeeType: OBFeeType1CodeSchema,
                          NegotiableIndicator: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Fee/charge which is usually negotiable rather than a fixed amount',
                            }),
                          ),
                          Notes: Schema.optionalKey(
                            Schema.Array(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 2000, {
                                  expected: 'a string of at most 2000 characters',
                                }),
                              ).annotate({
                                description:
                                  'Optional additional notes to supplement the fee/charge details.',
                              }),
                            ),
                          ),
                          OtherApplicationFrequency: Schema.optionalKey(OBOtherCodeType16Schema),
                          OtherCalculationFrequency: Schema.optionalKey(OBOtherCodeType17Schema),
                          OtherFeeCategoryType: Schema.optionalKey(OBOtherCodeType10Schema),
                          OtherFeeRateType: Schema.optionalKey(OBOtherCodeType18Schema),
                          OtherFeeType: Schema.optionalKey(OBOtherFeeChargeDetailTypeSchema),
                        }).annotate({ description: 'Other fees/charges details' }),
                      ).check(Schema.isMinLength(1)),
                      OtherTariffType: Schema.optionalKey(
                        Schema.Struct({
                          Code: Schema.optionalKey(OBCodeMnemonicSchema),
                          Description: Description3Schema,
                          Name: Name4Schema,
                        }).annotate({
                          description: 'Other tariff type which is not in the standard list.',
                        }),
                      ),
                      TariffName: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 350, {
                            expected: 'a string of at most 350 characters',
                          }),
                        ).annotate({ description: 'Name of the tariff' }),
                      ),
                      TariffType: Schema.optionalKey(
                        Schema.Literals(['TTEL', 'TTMX', 'TTOT']).annotate({
                          description: 'TariffType which defines the fee and charges.',
                        }),
                      ),
                    }).annotate({
                      description:
                        'Contains details of fees and charges which are not associated with either Overdraft or features/benefits',
                    }),
                  ),
                ),
                Overdraft: Schema.optionalKey(
                  Schema.Struct({
                    Notes: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 2000, {
                            expected: 'a string of at most 2000 characters',
                          }),
                        ).annotate({ description: 'Associated Notes about the overdraft rates' }),
                      ),
                    ),
                    OverdraftTierBandSet: Schema.Array(
                      Schema.Struct({
                        AuthorisedIndicator: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Indicates if the Overdraft is authorised (Y) or unauthorised (N)',
                          }),
                        ),
                        BufferAmount: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                          ).annotate({
                            description:
                              'When a customer exceeds their credit limit, a financial institution will not charge the customer unauthorised overdraft charges if they do not exceed by more than the buffer amount. Note: Authorised overdraft charges may still apply.',
                          }),
                        ),
                        Identification: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 35, {
                              expected: 'a string of at most 35 characters',
                            }),
                          ).annotate({
                            description:
                              'Unique and unambiguous identification of a  Tier Band for a overdraft product.',
                          }),
                        ),
                        Notes: Schema.optionalKey(
                          Schema.Array(
                            Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 1, {
                                expected: 'a string of at least 1 character',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 2000, {
                                expected: 'a string of at most 2000 characters',
                              }),
                            ).annotate({
                              description:
                                'Optional additional notes to supplement the overdraft Tier Band Set details',
                            }),
                          ),
                        ),
                        OverdraftFeesCharges: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              OverdraftFeeChargeCap: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    CappingPeriod: Schema.optionalKey(OBPeriod1CodeSchema),
                                    FeeCapAmount: Schema.optionalKey(OBAmount10Schema),
                                    FeeCapOccurrence: Schema.optionalKey(Number0Schema),
                                    FeeType: Schema.Array(
                                      Schema.Literals([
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
                                      ]).annotate({
                                        description: 'Fee/charge type which is being capped',
                                      }),
                                    ).check(Schema.isMinLength(1)),
                                    MinMaxType: OBMinMaxType1CodeSchema,
                                    Notes: Schema.optionalKey(
                                      Schema.Array(
                                        Schema.String.check(
                                          Schema.makeFilter((input) => [...input].length >= 1, {
                                            expected: 'a string of at least 1 character',
                                          }),
                                          Schema.makeFilter((input) => [...input].length <= 2000, {
                                            expected: 'a string of at most 2000 characters',
                                          }),
                                        ).annotate({
                                          description: 'Notes related to Overdraft fee charge cap',
                                        }),
                                      ),
                                    ),
                                    OtherFeeType: Schema.optionalKey(
                                      Schema.Array(
                                        Schema.Struct({
                                          Code: Schema.optionalKey(OBCodeMnemonicSchema),
                                          Description: Description3Schema,
                                          Name: Name4Schema,
                                        }).annotate({
                                          description:
                                            'Other fee type code which is not available in the standard code set',
                                        }),
                                      ),
                                    ),
                                  }).annotate({
                                    description:
                                      'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                  }),
                                ),
                              ),
                              OverdraftFeeChargeDetail: Schema.Array(
                                Schema.Struct({
                                  ApplicationFrequency: OBFeeFrequency1Code0Schema,
                                  CalculationFrequency: Schema.optionalKey(
                                    OBFeeFrequency1Code1Schema,
                                  ),
                                  FeeAmount: Schema.optionalKey(OBAmount12Schema),
                                  FeeRate: Schema.optionalKey(OBRate102Schema),
                                  FeeRateType: Schema.optionalKey(OBInterestRateType1Code0Schema),
                                  FeeType: OBOverdraftFeeType1CodeSchema,
                                  IncrementalBorrowingAmount: Schema.optionalKey(OBAmount11Schema),
                                  NegotiableIndicator: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        'Indicates whether fee and charges are negotiable',
                                    }),
                                  ),
                                  Notes: Schema.optionalKey(
                                    Schema.Array(
                                      Schema.String.check(
                                        Schema.makeFilter((input) => [...input].length >= 1, {
                                          expected: 'a string of at least 1 character',
                                        }),
                                        Schema.makeFilter((input) => [...input].length <= 2000, {
                                          expected: 'a string of at most 2000 characters',
                                        }),
                                      ).annotate({
                                        description:
                                          'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                      }),
                                    ),
                                  ),
                                  OtherApplicationFrequency:
                                    Schema.optionalKey(OBOtherCodeType11Schema),
                                  OtherCalculationFrequency:
                                    Schema.optionalKey(OBOtherCodeType12Schema),
                                  OtherFeeRateType: Schema.optionalKey(OBOtherCodeType14Schema),
                                  OtherFeeType: Schema.optionalKey(OBOtherCodeType13Schema),
                                  OverdraftControlIndicator: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                    }),
                                  ),
                                  OverdraftFeeChargeCap: Schema.optionalKey(
                                    Schema.Array(
                                      Schema.Struct({
                                        CappingPeriod: Schema.optionalKey(OBPeriod1CodeSchema),
                                        FeeCapAmount: Schema.optionalKey(OBAmount10Schema),
                                        FeeCapOccurrence: Schema.optionalKey(Number0Schema),
                                        FeeType: Schema.Array(
                                          Schema.Literals([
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
                                          ]).annotate({
                                            description: 'Fee/charge type which is being capped',
                                          }),
                                        ).check(Schema.isMinLength(1)),
                                        MinMaxType: OBMinMaxType1CodeSchema,
                                        Notes: Schema.optionalKey(
                                          Schema.Array(
                                            Schema.String.check(
                                              Schema.makeFilter((input) => [...input].length >= 1, {
                                                expected: 'a string of at least 1 character',
                                              }),
                                              Schema.makeFilter(
                                                (input) => [...input].length <= 2000,
                                                { expected: 'a string of at most 2000 characters' },
                                              ),
                                            ).annotate({
                                              description:
                                                'Notes related to Overdraft fee charge cap',
                                            }),
                                          ),
                                        ),
                                        OtherFeeType: Schema.optionalKey(
                                          Schema.Array(
                                            Schema.Struct({
                                              Code: Schema.optionalKey(OBCodeMnemonicSchema),
                                              Description: Description3Schema,
                                              Name: Name4Schema,
                                            }).annotate({
                                              description:
                                                'Other fee type code which is not available in the standard code set',
                                            }),
                                          ),
                                        ),
                                      }).annotate({
                                        description:
                                          'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                      }),
                                    ),
                                  ),
                                }).annotate({ description: 'Details about the fees/charges' }),
                              ).check(Schema.isMinLength(1)),
                            }).annotate({ description: 'Overdraft fees and charges details' }),
                          ),
                        ),
                        OverdraftTierBand: Schema.Array(
                          Schema.Struct({
                            AgreementLengthMax: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  'Specifies the maximum length of a band for a fixed overdraft agreement',
                              }),
                            ),
                            AgreementLengthMin: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  'Specifies the minimum length of a band for a fixed overdraft agreement',
                              }),
                            ),
                            AgreementPeriod: Schema.optionalKey(
                              Schema.Literals([
                                'PACT',
                                'PDAY',
                                'PHYR',
                                'PMTH',
                                'PQTR',
                                'PWEK',
                                'PYER',
                              ]).annotate({
                                description:
                                  'Specifies the period of a fixed length overdraft agreement',
                              }),
                            ),
                            BankGuaranteedIndicator: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it�s part of a government scheme, or whether the rate may vary dependent on the applicant�s circumstances.',
                              }),
                            ),
                            EAR: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                              ).annotate({
                                description:
                                  'EAR means Effective Annual Rate and/or Equivalent Annual Rate (frequently\nused interchangeably), being the actual annual interest rate of an Overdraft.',
                              }),
                            ),
                            Identification: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 35, {
                                  expected: 'a string of at most 35 characters',
                                }),
                              ).annotate({
                                description:
                                  'Unique and unambiguous identification of a  Tier Band for a overdraft.',
                              }),
                            ),
                            Notes: Schema.optionalKey(
                              Schema.Array(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 2000, {
                                    expected: 'a string of at most 2000 characters',
                                  }),
                                ).annotate({
                                  description:
                                    'Optional additional notes to supplement the Tier/band details',
                                }),
                              ),
                            ),
                            OverdraftFeesCharges: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  OverdraftFeeChargeCap: Schema.optionalKey(
                                    Schema.Array(
                                      Schema.Struct({
                                        CappingPeriod: Schema.optionalKey(OBPeriod1CodeSchema),
                                        FeeCapAmount: Schema.optionalKey(OBAmount10Schema),
                                        FeeCapOccurrence: Schema.optionalKey(Number0Schema),
                                        FeeType: Schema.Array(
                                          Schema.Literals([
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
                                          ]).annotate({
                                            description: 'Fee/charge type which is being capped',
                                          }),
                                        ).check(Schema.isMinLength(1)),
                                        MinMaxType: OBMinMaxType1CodeSchema,
                                        Notes: Schema.optionalKey(
                                          Schema.Array(
                                            Schema.String.check(
                                              Schema.makeFilter((input) => [...input].length >= 1, {
                                                expected: 'a string of at least 1 character',
                                              }),
                                              Schema.makeFilter(
                                                (input) => [...input].length <= 2000,
                                                { expected: 'a string of at most 2000 characters' },
                                              ),
                                            ).annotate({
                                              description:
                                                'Notes related to Overdraft fee charge cap',
                                            }),
                                          ),
                                        ),
                                        OtherFeeType: Schema.optionalKey(
                                          Schema.Array(
                                            Schema.Struct({
                                              Code: Schema.optionalKey(OBCodeMnemonicSchema),
                                              Description: Description3Schema,
                                              Name: Name4Schema,
                                            }).annotate({
                                              description:
                                                'Other fee type code which is not available in the standard code set',
                                            }),
                                          ),
                                        ),
                                      }).annotate({
                                        description:
                                          'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                      }),
                                    ),
                                  ),
                                  OverdraftFeeChargeDetail: Schema.Array(
                                    Schema.Struct({
                                      ApplicationFrequency: OBFeeFrequency1Code0Schema,
                                      CalculationFrequency: Schema.optionalKey(
                                        OBFeeFrequency1Code1Schema,
                                      ),
                                      FeeAmount: Schema.optionalKey(OBAmount12Schema),
                                      FeeRate: Schema.optionalKey(OBRate102Schema),
                                      FeeRateType: Schema.optionalKey(
                                        OBInterestRateType1Code0Schema,
                                      ),
                                      FeeType: OBOverdraftFeeType1CodeSchema,
                                      IncrementalBorrowingAmount:
                                        Schema.optionalKey(OBAmount11Schema),
                                      NegotiableIndicator: Schema.optionalKey(
                                        Schema.Boolean.annotate({
                                          description:
                                            'Indicates whether fee and charges are negotiable',
                                        }),
                                      ),
                                      Notes: Schema.optionalKey(
                                        Schema.Array(
                                          Schema.String.check(
                                            Schema.makeFilter((input) => [...input].length >= 1, {
                                              expected: 'a string of at least 1 character',
                                            }),
                                            Schema.makeFilter(
                                              (input) => [...input].length <= 2000,
                                              { expected: 'a string of at most 2000 characters' },
                                            ),
                                          ).annotate({
                                            description:
                                              'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                          }),
                                        ),
                                      ),
                                      OtherApplicationFrequency:
                                        Schema.optionalKey(OBOtherCodeType11Schema),
                                      OtherCalculationFrequency:
                                        Schema.optionalKey(OBOtherCodeType12Schema),
                                      OtherFeeRateType: Schema.optionalKey(OBOtherCodeType14Schema),
                                      OtherFeeType: Schema.optionalKey(OBOtherCodeType13Schema),
                                      OverdraftControlIndicator: Schema.optionalKey(
                                        Schema.Boolean.annotate({
                                          description:
                                            "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                        }),
                                      ),
                                      OverdraftFeeChargeCap: Schema.optionalKey(
                                        Schema.Array(
                                          Schema.Struct({
                                            CappingPeriod: Schema.optionalKey(OBPeriod1CodeSchema),
                                            FeeCapAmount: Schema.optionalKey(OBAmount10Schema),
                                            FeeCapOccurrence: Schema.optionalKey(Number0Schema),
                                            FeeType: Schema.Array(
                                              Schema.Literals([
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
                                              ]).annotate({
                                                description:
                                                  'Fee/charge type which is being capped',
                                              }),
                                            ).check(Schema.isMinLength(1)),
                                            MinMaxType: OBMinMaxType1CodeSchema,
                                            Notes: Schema.optionalKey(
                                              Schema.Array(
                                                Schema.String.check(
                                                  Schema.makeFilter(
                                                    (input) => [...input].length >= 1,
                                                    {
                                                      expected: 'a string of at least 1 character',
                                                    },
                                                  ),
                                                  Schema.makeFilter(
                                                    (input) => [...input].length <= 2000,
                                                    {
                                                      expected:
                                                        'a string of at most 2000 characters',
                                                    },
                                                  ),
                                                ).annotate({
                                                  description:
                                                    'Notes related to Overdraft fee charge cap',
                                                }),
                                              ),
                                            ),
                                            OtherFeeType: Schema.optionalKey(
                                              Schema.Array(
                                                Schema.Struct({
                                                  Code: Schema.optionalKey(OBCodeMnemonicSchema),
                                                  Description: Description3Schema,
                                                  Name: Name4Schema,
                                                }).annotate({
                                                  description:
                                                    'Other fee type code which is not available in the standard code set',
                                                }),
                                              ),
                                            ),
                                          }).annotate({
                                            description:
                                              'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                          }),
                                        ),
                                      ),
                                    }).annotate({ description: 'Details about the fees/charges' }),
                                  ).check(Schema.isMinLength(1)),
                                }).annotate({ description: 'Overdraft fees and charges' }),
                              ),
                            ),
                            OverdraftInterestChargingCoverage: Schema.optionalKey(
                              Schema.Literals(['INBA', 'INTI', 'INWH']).annotate({
                                description:
                                  'Refers to which interest rate is applied when interests are tiered. For example, if an overdraft balance is �2k and the interest tiers are:- 0-�500 0.1%, 500-1000 0.2%, 1000-10000 0.5%, then the applicable interest rate could either be 0.5% of the entire balance (since the account balance sits in the top interest tier) or (0.1%*500)+(0.2%*500)+(0.5%*1000). In the 1st situation, we say the interest is applied to the �Whole� of the account balance,  and in the 2nd that it is �Tiered�.',
                              }),
                            ),
                            TierValueMax: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                              ).annotate({ description: 'Maximum value of Overdraft Tier/Band' }),
                            ),
                            TierValueMin: Schema.String.check(
                              Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                            ).annotate({ description: 'Minimum value of Overdraft Tier/Band' }),
                          }).annotate({
                            description: 'Provides overdraft details for a specific tier or band',
                          }),
                        ).check(Schema.isMinLength(1)),
                        OverdraftType: Schema.optionalKey(
                          Schema.Literals(['OVCO', 'OVOD', 'OVOT']).annotate({
                            description:
                              "An overdraft can either be 'committed' which means that the facility cannot be withdrawn without reasonable notification before it's agreed end date, or 'on demand' which means that the financial institution can demand repayment at any point in time.",
                          }),
                        ),
                        TierBandMethod: Schema.Literals(['INBA', 'INTI', 'INWH']).annotate({
                          description:
                            "The methodology of how overdraft is charged. It can be:\n'Whole'  Where the same charge/rate is applied to the entirety of the overdraft balance (where charges are applicable). \n'Tiered' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount tiers defined by the lending financial organisation\n'Banded' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount bands defined by a government organisation.",
                        }),
                      }).annotate({ description: 'Tier band set details' }),
                    ).check(Schema.isMinLength(1)),
                  }).annotate({ description: 'Borrowing details' }),
                ),
                ProductDetails: Schema.optionalKey(
                  Schema.Struct({
                    FeeFreeLength: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The length/duration of the fee free period',
                      }),
                    ),
                    FeeFreeLengthPeriod: Schema.optionalKey(
                      Schema.Literals([
                        'PACT',
                        'PDAY',
                        'PHYR',
                        'PMTH',
                        'PQTR',
                        'PWEK',
                        'PYER',
                      ]).annotate({
                        description:
                          'The unit of period (days, weeks, months etc.) of the promotional length',
                      }),
                    ),
                    MonthlyMaximumCharge: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                      ).annotate({
                        description:
                          'The maximum relevant charges that could accrue as defined fully in Part 7 of the CMA order',
                      }),
                    ),
                    Notes: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 2000, {
                            expected: 'a string of at most 2000 characters',
                          }),
                        ).annotate({
                          description:
                            'Optional additional notes to supplement the Core product details',
                        }),
                      ),
                    ),
                    OtherSegment: Schema.optionalKey(OBOtherCodeType10Schema),
                    Segment: Schema.optionalKey(
                      Schema.Array(
                        Schema.Literals([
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
                        ]).annotate({
                          description:
                            'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd ',
                        }),
                      ),
                    ),
                  }),
                ),
                Repayment: Schema.optionalKey(
                  Schema.Struct({
                    AmountType: Schema.optionalKey(
                      Schema.Literals([
                        'RABD',
                        'RABL',
                        'RACI',
                        'RAFC',
                        'RAIO',
                        'RALT',
                        'USOT',
                      ]).annotate({
                        description:
                          'The repayment is for paying just the interest only or both interest and capital or bullet amount or balance to date etc',
                      }),
                    ),
                    Notes: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 2000, {
                            expected: 'a string of at most 2000 characters',
                          }),
                        ).annotate({
                          description: 'Optional additional notes to supplement the Repayment',
                        }),
                      ),
                    ),
                    OtherAmountType: Schema.optionalKey(
                      Schema.Struct({
                        Code: Schema.optionalKey(OBCodeMnemonicSchema),
                        Description: Description3Schema,
                        Name: Name4Schema,
                      }).annotate({
                        description: 'Other amount type which is not in the standard code list',
                      }),
                    ),
                    OtherRepaymentFrequency: Schema.optionalKey(
                      Schema.Struct({
                        Code: Schema.optionalKey(OBCodeMnemonicSchema),
                        Description: Description3Schema,
                        Name: Name4Schema,
                      }).annotate({
                        description:
                          'Other repayment frequency which is not in the standard code list',
                      }),
                    ),
                    OtherRepaymentType: Schema.optionalKey(
                      Schema.Struct({
                        Code: Schema.optionalKey(OBCodeMnemonicSchema),
                        Description: Description3Schema,
                        Name: Name4Schema,
                      }).annotate({
                        description: 'Other repayment type which is not in the standard code list',
                      }),
                    ),
                    RepaymentFeeCharges: Schema.optionalKey(
                      Schema.Struct({
                        RepaymentFeeChargeCap: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              CappingPeriod: Schema.optionalKey(OBPeriod1CodeSchema),
                              FeeCapAmount: Schema.optionalKey(OBAmount14Schema),
                              FeeCapOccurrence: Schema.optionalKey(Number1Schema),
                              FeeType: Schema.Array(
                                Schema.Literals([
                                  'FEPF',
                                  'FTOT',
                                  'FYAF',
                                  'FYAM',
                                  'FYAQ',
                                  'FYCP',
                                  'FYDB',
                                  'FYMI',
                                  'FYXX',
                                ]).annotate({
                                  description: 'Fee/charge type which is being capped',
                                }),
                              ).check(Schema.isMinLength(1)),
                              MinMaxType: OBMinMaxType1CodeSchema,
                              Notes: Schema.optionalKey(
                                Schema.Array(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 2000, {
                                      expected: 'a string of at most 2000 characters',
                                    }),
                                  ).annotate({
                                    description:
                                      'Free text for adding  extra details for fee charge cap',
                                  }),
                                ),
                              ),
                              OtherFeeType: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    Code: Schema.optionalKey(OBCodeMnemonicSchema),
                                    Description: Description3Schema,
                                    Name: Name4Schema,
                                  }).annotate({
                                    description:
                                      'Other fee type code which is not available in the standard code set',
                                  }),
                                ),
                              ),
                            }).annotate({
                              description:
                                'RepaymentFeeChargeCap sets daily, weekly, monthly, yearly limits on the fees that are charged',
                            }),
                          ),
                        ),
                        RepaymentFeeChargeDetail: Schema.Array(
                          Schema.Struct({
                            ApplicationFrequency: OBFeeFrequency1Code2Schema,
                            CalculationFrequency: OBFeeFrequency1Code3Schema,
                            FeeAmount: Schema.optionalKey(OBAmount13Schema),
                            FeeRate: Schema.optionalKey(OBRate112Schema),
                            FeeRateType: Schema.optionalKey(OBInterestRateType1Code1Schema),
                            FeeType: OBFeeType1CodeSchema,
                            NegotiableIndicator: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'Fee/charge which is usually negotiable rather than a fixed amount',
                              }),
                            ),
                            Notes: Schema.optionalKey(
                              Schema.Array(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 2000, {
                                    expected: 'a string of at most 2000 characters',
                                  }),
                                ).annotate({
                                  description:
                                    'Optional additional notes to supplement the fee/charge details.',
                                }),
                              ),
                            ),
                            OtherApplicationFrequency: Schema.optionalKey(OBOtherCodeType16Schema),
                            OtherCalculationFrequency: Schema.optionalKey(OBOtherCodeType17Schema),
                            OtherFeeRateType: Schema.optionalKey(OBOtherCodeType18Schema),
                            OtherFeeType: Schema.optionalKey(OBOtherFeeChargeDetailTypeSchema),
                          }).annotate({
                            description:
                              'Details about specific fees/charges that are applied for repayment',
                          }),
                        ).check(Schema.isMinLength(1)),
                      }).annotate({
                        description:
                          'Applicable fee/charges for repayment such as prepayment, full early repayment or non repayment.',
                      }),
                    ),
                    RepaymentFrequency: Schema.optionalKey(
                      Schema.Literals([
                        'SMDA',
                        'SMFL',
                        'SMFO',
                        'SMHY',
                        'SMMO',
                        'SMOT',
                        'SMQU',
                        'SMWE',
                        'SMYE',
                      ]).annotate({ description: 'Repayment frequency' }),
                    ),
                    RepaymentHoliday: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          MaxHolidayLength: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'The maximum length/duration of a Repayment Holiday',
                            }),
                          ),
                          MaxHolidayPeriod: Schema.optionalKey(
                            Schema.Literals([
                              'PACT',
                              'PDAY',
                              'PHYR',
                              'PMTH',
                              'PQTR',
                              'PWEK',
                              'PYER',
                            ]).annotate({
                              description:
                                'The unit of period (days, weeks, months etc.) of the repayment holiday',
                            }),
                          ),
                          Notes: Schema.optionalKey(
                            Schema.Array(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 2000, {
                                  expected: 'a string of at most 2000 characters',
                                }),
                              ).annotate({
                                description: 'Free text for adding details for repayment holiday',
                              }),
                            ),
                          ),
                        }).annotate({ description: 'Details of capital repayment holiday if any' }),
                      ),
                    ),
                    RepaymentType: Schema.optionalKey(
                      Schema.Literals([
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
                      ]).annotate({ description: 'Repayment type' }),
                    ),
                  }).annotate({ description: 'Repayment details of the Loan product' }),
                ),
                SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
              }).annotate({
                description: 'Other product type details associated with the account.',
              }),
            ),
            PCA: Schema.optionalKey(OBPCAData1Schema),
            ProductId: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 40, {
                  expected: 'a string of at most 40 characters',
                }),
              ).annotate({
                description:
                  'The unique ID that has been internally assigned by the financial institution to each of the current account banking products they market to their retail and/or small to medium enterprise (SME) customers.',
              }),
            ),
            ProductName: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 350, {
                  expected: 'a string of at most 350 characters',
                }),
              ).annotate({
                description:
                  'The name of the Product used for marketing purposes from a customer perspective. I.e. what the customer would recognise.',
              }),
            ),
            ProductType: Schema.Literals([
              'BusinessCurrentAccount',
              'CommercialCreditCard',
              'Other',
              'PersonalCurrentAccount',
              'SMELoan',
            ]).annotate({
              description: 'Product type : Personal Current Account, Business Current Account',
            }),
            SecondaryProductId: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 70, {
                  expected: 'a string of at most 70 characters',
                }),
              ).annotate({
                description:
                  'Any secondary Identification which  supports Product Identifier to uniquely identify the current account banking products.',
              }),
            ),
          }).annotate({ description: 'Product details associated with the Account' }),
        ),
      ),
    }).annotate({ description: 'Aligning with the read write specs structure.' }),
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
  .annotate({
    description: 'Product details of Other Product which is not avaiable in the standard list',
  })

export type OBReadProduct2 = Schema.Schema.Type<typeof OBReadProduct2Schema>

export const ScheduledPaymentDateTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'The date on which the scheduled payment will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type ScheduledPaymentDateTime = Schema.Schema.Type<typeof ScheduledPaymentDateTimeSchema>

export const ScheduledPaymentIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 40, {
    expected: 'a string of at most 40 characters',
  }),
).annotate({
  description:
    'A unique and immutable identifier used to identify the scheduled payment resource. This identifier has no meaning to the account owner.',
})

export type ScheduledPaymentId = Schema.Schema.Type<typeof ScheduledPaymentIdSchema>

export const OBScheduledPayment3Schema = Schema.StructWithRest(
  Schema.Struct({
    AccountId: AccountIdSchema,
    CreditorAccount: Schema.optionalKey(OBCashAccount51Schema),
    CreditorAgent: Schema.optionalKey(OBBranchAndFinancialInstitutionIdentification51Schema),
    DebtorReference: Schema.optionalKey(DebtorReferenceSchema),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmount1Schema,
    Reference: Schema.optionalKey(ReferenceSchema),
    ScheduledPaymentDateTime: ScheduledPaymentDateTimeSchema,
    ScheduledPaymentId: Schema.optionalKey(ScheduledPaymentIdSchema),
    ScheduledType: OBExternalScheduleType1CodeSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'AccountId',
        'CreditorAccount',
        'CreditorAgent',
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

export type OBScheduledPayment3 = Schema.Schema.Type<typeof OBScheduledPayment3Schema>

export const OBReadScheduledPayment3Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.Struct({
      ScheduledPayment: Schema.optionalKey(Schema.Array(OBScheduledPayment3Schema)),
    }),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBReadScheduledPayment3 = Schema.Schema.Type<typeof OBReadScheduledPayment3Schema>

export const StandingOrderIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 40, {
    expected: 'a string of at most 40 characters',
  }),
).annotate({
  description:
    'A unique and immutable identifier used to identify the standing order resource. This identifier has no meaning to the account owner.',
})

export type StandingOrderId = Schema.Schema.Type<typeof StandingOrderIdSchema>

export const OBStandingOrder6Schema = Schema.StructWithRest(
  Schema.Struct({
    AccountId: AccountIdSchema,
    CreditorAccount: Schema.optionalKey(OBCashAccount51Schema),
    CreditorAgent: Schema.optionalKey(OBBranchAndFinancialInstitutionIdentification51Schema),
    FinalPaymentAmount: Schema.optionalKey(OBActiveOrHistoricCurrencyAndAmount4Schema),
    FinalPaymentDateTime: Schema.optionalKey(FinalPaymentDateTimeSchema),
    FirstPaymentAmount: Schema.optionalKey(OBActiveOrHistoricCurrencyAndAmount2Schema),
    FirstPaymentDateTime: Schema.optionalKey(FirstPaymentDateTimeSchema),
    Frequency: Frequency1Schema,
    LastPaymentAmount: Schema.optionalKey(OBActiveOrHistoricCurrencyAndAmount11Schema),
    LastPaymentDateTime: Schema.optionalKey(LastPaymentDateTimeSchema),
    NextPaymentAmount: Schema.optionalKey(OBActiveOrHistoricCurrencyAndAmount3Schema),
    NextPaymentDateTime: Schema.optionalKey(NextPaymentDateTimeSchema),
    NumberOfPayments: Schema.optionalKey(NumberOfPaymentsSchema),
    Reference: Schema.optionalKey(ReferenceSchema),
    StandingOrderId: Schema.optionalKey(StandingOrderIdSchema),
    StandingOrderStatusCode: Schema.optionalKey(OBExternalStandingOrderStatus1CodeSchema),
    SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'AccountId',
        'CreditorAccount',
        'CreditorAgent',
        'FinalPaymentAmount',
        'FinalPaymentDateTime',
        'FirstPaymentAmount',
        'FirstPaymentDateTime',
        'Frequency',
        'LastPaymentAmount',
        'LastPaymentDateTime',
        'NextPaymentAmount',
        'NextPaymentDateTime',
        'NumberOfPayments',
        'Reference',
        'StandingOrderId',
        'StandingOrderStatusCode',
        'SupplementaryData',
      ].includes(key),
    ),
  ),
)

export type OBStandingOrder6 = Schema.Schema.Type<typeof OBStandingOrder6Schema>

export const OBReadStandingOrder6Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: Schema.Struct({
      StandingOrder: Schema.optionalKey(Schema.Array(OBStandingOrder6Schema)),
    }),
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBReadStandingOrder6 = Schema.Schema.Type<typeof OBReadStandingOrder6Schema>

export const OBReadStatement2Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: OBReadDataStatement2Schema,
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBReadStatement2 = Schema.Schema.Type<typeof OBReadStatement2Schema>

export const OBReadTransaction6Schema = Schema.StructWithRest(
  Schema.Struct({
    Data: OBReadDataTransaction6Schema,
    Links: Schema.optionalKey(LinksSchema),
    Meta: Schema.optionalKey(MetaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['Data', 'Links', 'Meta'].includes(key)),
  ),
)

export type OBReadTransaction6 = Schema.Schema.Type<typeof OBReadTransaction6Schema>

export const OBScheduledPayment3BasicSchema = Schema.StructWithRest(
  Schema.Struct({
    AccountId: AccountIdSchema,
    DebtorReference: Schema.optionalKey(DebtorReferenceSchema),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmount1Schema,
    Reference: Schema.optionalKey(ReferenceSchema),
    ScheduledPaymentDateTime: ScheduledPaymentDateTimeSchema,
    ScheduledPaymentId: Schema.optionalKey(ScheduledPaymentIdSchema),
    ScheduledType: OBExternalScheduleType1CodeSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'AccountId',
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

export type OBScheduledPayment3Basic = Schema.Schema.Type<typeof OBScheduledPayment3BasicSchema>

export const OBScheduledPayment3DetailSchema = Schema.StructWithRest(
  Schema.Struct({
    AccountId: AccountIdSchema,
    CreditorAccount: OBCashAccount51Schema,
    CreditorAgent: Schema.optionalKey(OBBranchAndFinancialInstitutionIdentification51Schema),
    DebtorReference: Schema.optionalKey(DebtorReferenceSchema),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmount1Schema,
    Reference: Schema.optionalKey(ReferenceSchema),
    ScheduledPaymentDateTime: ScheduledPaymentDateTimeSchema,
    ScheduledPaymentId: Schema.optionalKey(ScheduledPaymentIdSchema),
    ScheduledType: OBExternalScheduleType1CodeSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'AccountId',
        'CreditorAccount',
        'CreditorAgent',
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

export type OBScheduledPayment3Detail = Schema.Schema.Type<typeof OBScheduledPayment3DetailSchema>

export const OBStandingOrder6BasicSchema = Schema.StructWithRest(
  Schema.Struct({
    AccountId: AccountIdSchema,
    FinalPaymentAmount: Schema.optionalKey(OBActiveOrHistoricCurrencyAndAmount4Schema),
    FinalPaymentDateTime: Schema.optionalKey(FinalPaymentDateTimeSchema),
    FirstPaymentAmount: Schema.optionalKey(OBActiveOrHistoricCurrencyAndAmount2Schema),
    FirstPaymentDateTime: Schema.optionalKey(FirstPaymentDateTimeSchema),
    Frequency: Frequency1Schema,
    LastPaymentAmount: Schema.optionalKey(OBActiveOrHistoricCurrencyAndAmount11Schema),
    LastPaymentDateTime: Schema.optionalKey(LastPaymentDateTimeSchema),
    NextPaymentAmount: Schema.optionalKey(OBActiveOrHistoricCurrencyAndAmount3Schema),
    NextPaymentDateTime: Schema.optionalKey(NextPaymentDateTimeSchema),
    NumberOfPayments: Schema.optionalKey(NumberOfPaymentsSchema),
    Reference: Schema.optionalKey(ReferenceSchema),
    StandingOrderId: Schema.optionalKey(StandingOrderIdSchema),
    StandingOrderStatusCode: Schema.optionalKey(OBExternalStandingOrderStatus1CodeSchema),
    SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'AccountId',
        'FinalPaymentAmount',
        'FinalPaymentDateTime',
        'FirstPaymentAmount',
        'FirstPaymentDateTime',
        'Frequency',
        'LastPaymentAmount',
        'LastPaymentDateTime',
        'NextPaymentAmount',
        'NextPaymentDateTime',
        'NumberOfPayments',
        'Reference',
        'StandingOrderId',
        'StandingOrderStatusCode',
        'SupplementaryData',
      ].includes(key),
    ),
  ),
)

export type OBStandingOrder6Basic = Schema.Schema.Type<typeof OBStandingOrder6BasicSchema>

export const OBStandingOrder6DetailSchema = Schema.StructWithRest(
  Schema.Struct({
    AccountId: AccountIdSchema,
    CreditorAccount: OBCashAccount51Schema,
    CreditorAgent: Schema.optionalKey(OBBranchAndFinancialInstitutionIdentification51Schema),
    FinalPaymentAmount: Schema.optionalKey(OBActiveOrHistoricCurrencyAndAmount4Schema),
    FinalPaymentDateTime: Schema.optionalKey(FinalPaymentDateTimeSchema),
    FirstPaymentAmount: Schema.optionalKey(OBActiveOrHistoricCurrencyAndAmount2Schema),
    FirstPaymentDateTime: Schema.optionalKey(FirstPaymentDateTimeSchema),
    Frequency: Frequency1Schema,
    LastPaymentAmount: Schema.optionalKey(OBActiveOrHistoricCurrencyAndAmount11Schema),
    LastPaymentDateTime: Schema.optionalKey(LastPaymentDateTimeSchema),
    NextPaymentAmount: Schema.optionalKey(OBActiveOrHistoricCurrencyAndAmount3Schema),
    NextPaymentDateTime: Schema.optionalKey(NextPaymentDateTimeSchema),
    NumberOfPayments: Schema.optionalKey(NumberOfPaymentsSchema),
    Reference: Schema.optionalKey(ReferenceSchema),
    StandingOrderId: Schema.optionalKey(StandingOrderIdSchema),
    StandingOrderStatusCode: Schema.optionalKey(OBExternalStandingOrderStatus1CodeSchema),
    SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'AccountId',
        'CreditorAccount',
        'CreditorAgent',
        'FinalPaymentAmount',
        'FinalPaymentDateTime',
        'FirstPaymentAmount',
        'FirstPaymentDateTime',
        'Frequency',
        'LastPaymentAmount',
        'LastPaymentDateTime',
        'NextPaymentAmount',
        'NextPaymentDateTime',
        'NumberOfPayments',
        'Reference',
        'StandingOrderId',
        'StandingOrderStatusCode',
        'SupplementaryData',
      ].includes(key),
    ),
  ),
)

export type OBStandingOrder6Detail = Schema.Schema.Type<typeof OBStandingOrder6DetailSchema>

export const OBStatement2BasicSchema = Schema.StructWithRest(
  Schema.Struct({
    AccountId: AccountIdSchema,
    CreationDateTime: CreationDateTimeSchema,
    EndDateTime: EndDateTimeSchema,
    StartDateTime: StartDateTimeSchema,
    StatementBenefit: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          Amount: OBActiveOrHistoricCurrencyAndAmount5Schema,
          Type: OBExternalStatementBenefitType1CodeSchema,
        }).annotate({
          description:
            'Set of elements used to provide details of a benefit or reward amount for the statement resource.',
        }),
      ),
    ),
    StatementDateTime: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          DateTime: DateTimeSchema,
          Type: OBExternalStatementDateTimeType1CodeSchema,
        }).annotate({
          description:
            'Set of elements used to provide details of a generic date time for the statement resource.',
        }),
      ),
    ),
    StatementDescription: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 500, {
            expected: 'a string of at most 500 characters',
          }),
        ).annotate({
          description: 'Other descriptions that may be available for the statement resource.',
        }),
      ),
    ),
    StatementFee: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          Amount: OBActiveOrHistoricCurrencyAndAmount6Schema,
          CreditDebitIndicator: OBCreditDebitCode0Schema,
          Description: Schema.optionalKey(Description1Schema),
          Frequency: Schema.optionalKey(OBExternalStatementFeeFrequency1CodeSchema),
          Rate: Schema.optionalKey(OBRate10Schema),
          RateType: Schema.optionalKey(OBExternalStatementFeeRateType1CodeSchema),
          Type: OBExternalStatementFeeType1CodeSchema,
        }).annotate({
          description:
            'Set of elements used to provide details of a fee for the statement resource.',
        }),
      ),
    ),
    StatementId: Schema.optionalKey(StatementIdSchema),
    StatementInterest: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          Amount: OBActiveOrHistoricCurrencyAndAmount7Schema,
          CreditDebitIndicator: OBCreditDebitCode0Schema,
          Description: Schema.optionalKey(Description2Schema),
          Frequency: Schema.optionalKey(OBExternalStatementInterestFrequency1CodeSchema),
          Rate: Schema.optionalKey(OBRate11Schema),
          RateType: Schema.optionalKey(OBExternalStatementInterestRateType1CodeSchema),
          Type: OBExternalStatementInterestType1CodeSchema,
        }).annotate({
          description:
            'Set of elements used to provide details of a generic interest amount related to the statement resource.',
        }),
      ),
    ),
    StatementRate: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({ Rate: RateSchema, Type: OBExternalStatementRateType1CodeSchema }).annotate({
          description:
            'Set of elements used to provide details of a generic rate related to the statement resource.',
        }),
      ),
    ),
    StatementReference: Schema.optionalKey(StatementReferenceSchema),
    StatementValue: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          Type: OBExternalStatementValueType1CodeSchema,
          Value: ValueSchema,
        }).annotate({
          description:
            'Set of elements used to provide details of a generic number value related to the statement resource.',
        }),
      ),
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
          'StatementBenefit',
          'StatementDateTime',
          'StatementDescription',
          'StatementFee',
          'StatementId',
          'StatementInterest',
          'StatementRate',
          'StatementReference',
          'StatementValue',
          'Type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Provides further details on a statement resource.' })

export type OBStatement2Basic = Schema.Schema.Type<typeof OBStatement2BasicSchema>

export const OBStatement2DetailSchema = Schema.StructWithRest(
  Schema.Struct({
    AccountId: AccountIdSchema,
    CreationDateTime: CreationDateTimeSchema,
    EndDateTime: EndDateTimeSchema,
    StartDateTime: StartDateTimeSchema,
    StatementAmount: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          Amount: OBActiveOrHistoricCurrencyAndAmount8Schema,
          CreditDebitIndicator: OBCreditDebitCode0Schema,
          Type: OBExternalStatementAmountType1CodeSchema,
        }).annotate({
          description:
            'Set of elements used to provide details of a generic amount for the statement resource.',
        }),
      ),
    ),
    StatementBenefit: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          Amount: OBActiveOrHistoricCurrencyAndAmount5Schema,
          Type: OBExternalStatementBenefitType1CodeSchema,
        }).annotate({
          description:
            'Set of elements used to provide details of a benefit or reward amount for the statement resource.',
        }),
      ),
    ),
    StatementDateTime: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          DateTime: DateTimeSchema,
          Type: OBExternalStatementDateTimeType1CodeSchema,
        }).annotate({
          description:
            'Set of elements used to provide details of a generic date time for the statement resource.',
        }),
      ),
    ),
    StatementDescription: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 500, {
            expected: 'a string of at most 500 characters',
          }),
        ).annotate({
          description: 'Other descriptions that may be available for the statement resource.',
        }),
      ),
    ),
    StatementFee: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          Amount: OBActiveOrHistoricCurrencyAndAmount6Schema,
          CreditDebitIndicator: OBCreditDebitCode0Schema,
          Description: Schema.optionalKey(Description1Schema),
          Frequency: Schema.optionalKey(OBExternalStatementFeeFrequency1CodeSchema),
          Rate: Schema.optionalKey(OBRate10Schema),
          RateType: Schema.optionalKey(OBExternalStatementFeeRateType1CodeSchema),
          Type: OBExternalStatementFeeType1CodeSchema,
        }).annotate({
          description:
            'Set of elements used to provide details of a fee for the statement resource.',
        }),
      ),
    ),
    StatementId: Schema.optionalKey(StatementIdSchema),
    StatementInterest: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          Amount: OBActiveOrHistoricCurrencyAndAmount7Schema,
          CreditDebitIndicator: OBCreditDebitCode0Schema,
          Description: Schema.optionalKey(Description2Schema),
          Frequency: Schema.optionalKey(OBExternalStatementInterestFrequency1CodeSchema),
          Rate: Schema.optionalKey(OBRate11Schema),
          RateType: Schema.optionalKey(OBExternalStatementInterestRateType1CodeSchema),
          Type: OBExternalStatementInterestType1CodeSchema,
        }).annotate({
          description:
            'Set of elements used to provide details of a generic interest amount related to the statement resource.',
        }),
      ),
    ),
    StatementRate: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({ Rate: RateSchema, Type: OBExternalStatementRateType1CodeSchema }).annotate({
          description:
            'Set of elements used to provide details of a generic rate related to the statement resource.',
        }),
      ),
    ),
    StatementReference: Schema.optionalKey(StatementReferenceSchema),
    StatementValue: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          Type: OBExternalStatementValueType1CodeSchema,
          Value: ValueSchema,
        }).annotate({
          description:
            'Set of elements used to provide details of a generic number value related to the statement resource.',
        }),
      ),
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
          'StatementAmount',
          'StatementBenefit',
          'StatementDateTime',
          'StatementDescription',
          'StatementFee',
          'StatementId',
          'StatementInterest',
          'StatementRate',
          'StatementReference',
          'StatementValue',
          'Type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Provides further details on a statement resource.' })

export type OBStatement2Detail = Schema.Schema.Type<typeof OBStatement2DetailSchema>

export const OBTransaction6BasicSchema = Schema.StructWithRest(
  Schema.Struct({
    AccountId: AccountIdSchema,
    AddressLine: Schema.optionalKey(AddressLineSchema),
    Amount: OBActiveOrHistoricCurrencyAndAmount9Schema,
    BankTransactionCode: Schema.optionalKey(OBBankTransactionCodeStructure1Schema),
    BookingDateTime: BookingDateTimeSchema,
    CardInstrument: Schema.optionalKey(OBTransactionCardInstrument1Schema),
    ChargeAmount: Schema.optionalKey(OBActiveOrHistoricCurrencyAndAmount10Schema),
    CreditDebitIndicator: OBCreditDebitCode1Schema,
    CurrencyExchange: Schema.optionalKey(OBCurrencyExchange5Schema),
    ProprietaryBankTransactionCode: Schema.optionalKey(
      ProprietaryBankTransactionCodeStructure1Schema,
    ),
    StatementReference: Schema.optionalKey(Schema.Array(StatementReferenceSchema)),
    Status: OBEntryStatus1CodeSchema,
    SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
    TransactionId: Schema.optionalKey(TransactionIdSchema),
    TransactionMutability: Schema.optionalKey(OBTransactionMutability1CodeSchema),
    TransactionReference: Schema.optionalKey(TransactionReferenceSchema),
    ValueDateTime: Schema.optionalKey(ValueDateTimeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AccountId',
          'AddressLine',
          'Amount',
          'BankTransactionCode',
          'BookingDateTime',
          'CardInstrument',
          'ChargeAmount',
          'CreditDebitIndicator',
          'CurrencyExchange',
          'ProprietaryBankTransactionCode',
          'StatementReference',
          'Status',
          'SupplementaryData',
          'TransactionId',
          'TransactionMutability',
          'TransactionReference',
          'ValueDateTime',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Provides further details on an entry in the report.' })

export type OBTransaction6Basic = Schema.Schema.Type<typeof OBTransaction6BasicSchema>

export const OBTransaction6DetailSchema = Schema.StructWithRest(
  Schema.Struct({
    AccountId: AccountIdSchema,
    AddressLine: Schema.optionalKey(AddressLineSchema),
    Amount: OBActiveOrHistoricCurrencyAndAmount9Schema,
    Balance: Schema.optionalKey(OBTransactionCashBalanceSchema),
    BankTransactionCode: Schema.optionalKey(OBBankTransactionCodeStructure1Schema),
    BookingDateTime: BookingDateTimeSchema,
    CardInstrument: Schema.optionalKey(OBTransactionCardInstrument1Schema),
    ChargeAmount: Schema.optionalKey(OBActiveOrHistoricCurrencyAndAmount10Schema),
    CreditDebitIndicator: OBCreditDebitCode1Schema,
    CreditorAccount: Schema.optionalKey(OBCashAccount60Schema),
    CreditorAgent: Schema.optionalKey(OBBranchAndFinancialInstitutionIdentification61Schema),
    CurrencyExchange: Schema.optionalKey(OBCurrencyExchange5Schema),
    DebtorAccount: Schema.optionalKey(OBCashAccount61Schema),
    DebtorAgent: Schema.optionalKey(OBBranchAndFinancialInstitutionIdentification62Schema),
    MerchantDetails: Schema.optionalKey(OBMerchantDetails1Schema),
    ProprietaryBankTransactionCode: Schema.optionalKey(
      ProprietaryBankTransactionCodeStructure1Schema,
    ),
    StatementReference: Schema.optionalKey(Schema.Array(StatementReferenceSchema)),
    Status: OBEntryStatus1CodeSchema,
    SupplementaryData: Schema.optionalKey(OBSupplementaryData1Schema),
    TransactionId: Schema.optionalKey(TransactionIdSchema),
    TransactionInformation: Schema.optionalKey(TransactionInformationSchema),
    TransactionMutability: Schema.optionalKey(OBTransactionMutability1CodeSchema),
    TransactionReference: Schema.optionalKey(TransactionReferenceSchema),
    ValueDateTime: Schema.optionalKey(ValueDateTimeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AccountId',
          'AddressLine',
          'Amount',
          'Balance',
          'BankTransactionCode',
          'BookingDateTime',
          'CardInstrument',
          'ChargeAmount',
          'CreditDebitIndicator',
          'CreditorAccount',
          'CreditorAgent',
          'CurrencyExchange',
          'DebtorAccount',
          'DebtorAgent',
          'MerchantDetails',
          'ProprietaryBankTransactionCode',
          'StatementReference',
          'Status',
          'SupplementaryData',
          'TransactionId',
          'TransactionInformation',
          'TransactionMutability',
          'TransactionReference',
          'ValueDateTime',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Provides further details on an entry in the report.' })

export type OBTransaction6Detail = Schema.Schema.Type<typeof OBTransaction6DetailSchema>

export const AccountIdParamsSchema = Schema.String
export const AuthorizationParamsSchema = Schema.String
export const ConsentIdParamsSchema = Schema.String
export const FromBookingDateTimeParamParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const FromStatementDateTimeParamParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const StatementIdParamsSchema = Schema.String
export const ToBookingDateTimeParamParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const ToStatementDateTimeParamParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const XCustomerUserAgentParamsSchema = Schema.String
export const XFapiAuthDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
  ),
)
export const XFapiCustomerIpAddressParamsSchema = Schema.String
export const XFapiInteractionIdParamsSchema = Schema.String
export const XIdempotencyKeyParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?!\s)(.*)(\S)$/),
  Schema.makeFilter((input) => [...input].length <= 40, {
    expected: 'a string of at most 40 characters',
  }),
)
export const XJwsSignatureParamsSchema = Schema.String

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
    'application/jose+jwe': { schema: OBReadConsentResponse1Schema },
    'application/json': { schema: OBReadConsentResponse1Schema },
    'application/json; charset=utf-8': { schema: OBReadConsentResponse1Schema },
  },
  description: 'Account Access Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _200AccountsAccountIdBalancesReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBReadBalance1Schema },
    'application/json': { schema: OBReadBalance1Schema },
    'application/json; charset=utf-8': { schema: OBReadBalance1Schema },
  },
  description: 'Balances Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _200AccountsAccountIdBeneficiariesReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBReadBeneficiary5Schema },
    'application/json': { schema: OBReadBeneficiary5Schema },
    'application/json; charset=utf-8': { schema: OBReadBeneficiary5Schema },
  },
  description: 'Beneficiaries Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _200AccountsAccountIdDirectDebitsReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBReadDirectDebit2Schema },
    'application/json': { schema: OBReadDirectDebit2Schema },
    'application/json; charset=utf-8': { schema: OBReadDirectDebit2Schema },
  },
  description: 'Direct Debits Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _200AccountsAccountIdOffersReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBReadOffer1Schema },
    'application/json': { schema: OBReadOffer1Schema },
    'application/json; charset=utf-8': { schema: OBReadOffer1Schema },
  },
  description: 'Offers Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _200AccountsAccountIdPartiesReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBReadParty3Schema },
    'application/json': { schema: OBReadParty3Schema },
    'application/json; charset=utf-8': { schema: OBReadParty3Schema },
  },
  description: 'Parties Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _200AccountsAccountIdPartyReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBReadParty2Schema },
    'application/json': { schema: OBReadParty2Schema },
    'application/json; charset=utf-8': { schema: OBReadParty2Schema },
  },
  description: 'Parties Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _200AccountsAccountIdProductReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBReadProduct2Schema },
    'application/json': { schema: OBReadProduct2Schema },
    'application/json; charset=utf-8': { schema: OBReadProduct2Schema },
  },
  description: 'Products Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _200AccountsAccountIdReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBReadAccount6Schema },
    'application/json': { schema: OBReadAccount6Schema },
    'application/json; charset=utf-8': { schema: OBReadAccount6Schema },
  },
  description: 'Accounts Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _200AccountsAccountIdScheduledPaymentsReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBReadScheduledPayment3Schema },
    'application/json': { schema: OBReadScheduledPayment3Schema },
    'application/json; charset=utf-8': { schema: OBReadScheduledPayment3Schema },
  },
  description: 'Scheduled Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _200AccountsAccountIdStandingOrdersReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBReadStandingOrder6Schema },
    'application/json': { schema: OBReadStandingOrder6Schema },
    'application/json; charset=utf-8': { schema: OBReadStandingOrder6Schema },
  },
  description: 'Standing Orders Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _200AccountsAccountIdStatementsReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBReadStatement2Schema },
    'application/json': { schema: OBReadStatement2Schema },
    'application/json; charset=utf-8': { schema: OBReadStatement2Schema },
  },
  description: 'Statements Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _200AccountsAccountIdStatementsStatementIdFileReadResponse = {
  content: {
    'application/jose+jwe': { schema: FileSchema },
    'application/json': { schema: FileSchema },
    'application/json; charset=utf-8': { schema: FileSchema },
  },
  description: 'Statements Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _200AccountsAccountIdStatementsStatementIdReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBReadStatement2Schema },
    'application/json': { schema: OBReadStatement2Schema },
    'application/json; charset=utf-8': { schema: OBReadStatement2Schema },
  },
  description: 'Statements Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _200AccountsAccountIdStatementsStatementIdTransactionsReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBReadTransaction6Schema },
    'application/json': { schema: OBReadTransaction6Schema },
    'application/json; charset=utf-8': { schema: OBReadTransaction6Schema },
  },
  description: 'Transactions Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _200AccountsAccountIdTransactionsReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBReadTransaction6Schema },
    'application/json': { schema: OBReadTransaction6Schema },
    'application/json; charset=utf-8': { schema: OBReadTransaction6Schema },
  },
  description: 'Transactions Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _200AccountsReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBReadAccount6Schema },
    'application/json': { schema: OBReadAccount6Schema },
    'application/json; charset=utf-8': { schema: OBReadAccount6Schema },
  },
  description: 'Accounts Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _200BalancesReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBReadBalance1Schema },
    'application/json': { schema: OBReadBalance1Schema },
    'application/json; charset=utf-8': { schema: OBReadBalance1Schema },
  },
  description: 'Balances Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _200BeneficiariesReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBReadBeneficiary5Schema },
    'application/json': { schema: OBReadBeneficiary5Schema },
    'application/json; charset=utf-8': { schema: OBReadBeneficiary5Schema },
  },
  description: 'Beneficiaries Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _200DirectDebitsReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBReadDirectDebit2Schema },
    'application/json': { schema: OBReadDirectDebit2Schema },
    'application/json; charset=utf-8': { schema: OBReadDirectDebit2Schema },
  },
  description: 'Direct Debits Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _200OffersReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBReadOffer1Schema },
    'application/json': { schema: OBReadOffer1Schema },
    'application/json; charset=utf-8': { schema: OBReadOffer1Schema },
  },
  description: 'Offers Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _200PartyReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBReadParty2Schema },
    'application/json': { schema: OBReadParty2Schema },
    'application/json; charset=utf-8': { schema: OBReadParty2Schema },
  },
  description: 'Parties Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _200ProductsReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBReadProduct2Schema },
    'application/json': { schema: OBReadProduct2Schema },
    'application/json; charset=utf-8': { schema: OBReadProduct2Schema },
  },
  description: 'Products Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _200ScheduledPaymentsReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBReadScheduledPayment3Schema },
    'application/json': { schema: OBReadScheduledPayment3Schema },
    'application/json; charset=utf-8': { schema: OBReadScheduledPayment3Schema },
  },
  description: 'Scheduled Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _200StandingOrdersReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBReadStandingOrder6Schema },
    'application/json': { schema: OBReadStandingOrder6Schema },
    'application/json; charset=utf-8': { schema: OBReadStandingOrder6Schema },
  },
  description: 'Standing Orders Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _200StatementsReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBReadStatement2Schema },
    'application/json': { schema: OBReadStatement2Schema },
    'application/json; charset=utf-8': { schema: OBReadStatement2Schema },
  },
  description: 'Statements Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _200TransactionsReadResponse = {
  content: {
    'application/jose+jwe': { schema: OBReadTransaction6Schema },
    'application/json': { schema: OBReadTransaction6Schema },
    'application/json; charset=utf-8': { schema: OBReadTransaction6Schema },
  },
  description: 'Transactions Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _201AccountAccessConsentsCreatedResponse = {
  content: {
    'application/jose+jwe': { schema: OBReadConsentResponse1Schema },
    'application/json': { schema: OBReadConsentResponse1Schema },
    'application/json; charset=utf-8': { schema: OBReadConsentResponse1Schema },
  },
  description: 'Account Access Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _204AccountAccessConsentsConsentIdDeletedResponse = {
  description: 'Account Access Consents Deleted',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _400ErrorResponse = {
  content: {
    'application/jose+jwe': { schema: OBErrorResponse1Schema },
    'application/json': { schema: OBErrorResponse1Schema },
    'application/json; charset=utf-8': { schema: OBErrorResponse1Schema },
  },
  description: 'Bad request',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _401ErrorResponse = {
  description: 'Unauthorized',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _403ErrorResponse = {
  content: {
    'application/jose+jwe': { schema: OBErrorResponse1Schema },
    'application/json': { schema: OBErrorResponse1Schema },
    'application/json; charset=utf-8': { schema: OBErrorResponse1Schema },
  },
  description: 'Forbidden',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _404ErrorResponse = {
  description: 'Not found',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _405ErrorResponse = {
  description: 'Method Not Allowed',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _406ErrorResponse = {
  description: 'Not Acceptable',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _415ErrorResponse = {
  description: 'Unsupported Media Type',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _429ErrorResponse = {
  description: 'Too Many Requests',
  headers: {
    'Retry-After': {
      description: 'Number in seconds to wait',
      schema: Schema.Number.check(Schema.isInt()),
    },
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}
export const _500ErrorResponse = {
  content: {
    'application/jose+jwe': { schema: OBErrorResponse1Schema },
    'application/json': { schema: OBErrorResponse1Schema },
    'application/json; charset=utf-8': { schema: OBErrorResponse1Schema },
  },
  description: 'Internal Server Error',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: Schema.String,
    },
  },
}

export const postAccountAccessConsentsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OBReadConsent1Schema),
  response: Schema.toStandardSchemaV1(OBReadConsentResponse1Schema),
})

export const getAccountAccessConsentsConsentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadConsentResponse1Schema),
})

export const deleteAccountAccessConsentsConsentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getAccountsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadAccount6Schema),
})

export const getAccountsAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ AccountId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadAccount6Schema),
})

export const getAccountsAccountIdBalancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ AccountId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadBalance1Schema),
})

export const getAccountsAccountIdBeneficiariesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ AccountId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadBeneficiary5Schema),
})

export const getAccountsAccountIdDirectDebitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ AccountId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadDirectDebit2Schema),
})

export const getAccountsAccountIdOffersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ AccountId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadOffer1Schema),
})

export const getAccountsAccountIdPartiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ AccountId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadParty3Schema),
})

export const getAccountsAccountIdPartyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ AccountId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadParty2Schema),
})

export const getAccountsAccountIdProductHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ AccountId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadProduct2Schema),
})

export const getAccountsAccountIdScheduledPaymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ AccountId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadScheduledPayment3Schema),
})

export const getAccountsAccountIdStandingOrdersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ AccountId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadStandingOrder6Schema),
})

export const getAccountsAccountIdStatementsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ AccountId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromStatementDateTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      toStatementDateTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadStatement2Schema),
})

export const getAccountsAccountIdStatementsStatementIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ StatementId: Schema.String, AccountId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadStatement2Schema),
})

export const getAccountsAccountIdStatementsStatementIdFileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ StatementId: Schema.String, AccountId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FileSchema),
})

export const getAccountsAccountIdStatementsStatementIdTransactionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ StatementId: Schema.String, AccountId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadTransaction6Schema),
})

export const getAccountsAccountIdTransactionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ AccountId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromBookingDateTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      toBookingDateTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadTransaction6Schema),
})

export const getBalancesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadBalance1Schema),
})

export const getBeneficiariesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadBeneficiary5Schema),
})

export const getDirectDebitsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadDirectDebit2Schema),
})

export const getOffersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadOffer1Schema),
})

export const getPartyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadParty2Schema),
})

export const getProductsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadProduct2Schema),
})

export const getScheduledPaymentsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadScheduledPayment3Schema),
})

export const getStandingOrdersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadStandingOrder6Schema),
})

export const getStatementsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromStatementDateTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      toStatementDateTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadStatement2Schema),
})

export const getTransactionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromBookingDateTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      toBookingDateTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-fapi-auth-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          ),
        ),
      ),
      'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
      'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
      authorization: Schema.String,
      'x-customer-user-agent': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OBReadTransaction6Schema),
})
