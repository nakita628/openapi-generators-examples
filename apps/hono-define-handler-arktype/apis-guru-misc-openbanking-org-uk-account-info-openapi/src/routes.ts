import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccountIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
  .describe(
    'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
  )

export type AccountId = typeof AccountIdSchema.infer

export const ActiveOrHistoricCurrencyCode0Schema = type('string')
  .and(/^[A-Z]{3,3}$/)
  .describe(
    'Identification of the currency in which the account is held. \nUsage: Currency should only be used in case one and the same account number covers several currencies\nand the initiating party needs to identify which currency needs to be used for settlement on the account.',
  )

export type ActiveOrHistoricCurrencyCode0 = typeof ActiveOrHistoricCurrencyCode0Schema.infer

export const ActiveOrHistoricCurrencyCode1Schema = type('string')
  .and(/^[A-Z]{3,3}$/)
  .describe(
    'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
  )

export type ActiveOrHistoricCurrencyCode1 = typeof ActiveOrHistoricCurrencyCode1Schema.infer

export const AddressLineSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
  .describe(
    'Information that locates and identifies a specific address for a transaction entry, that is presented in free format text.',
  )

export type AddressLine = typeof AddressLineSchema.infer

export const BeneficiaryIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
  .describe(
    'A unique and immutable identifier used to identify the beneficiary resource. This identifier has no meaning to the account owner.',
  )

export type BeneficiaryId = typeof BeneficiaryIdSchema.infer

export const BookingDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  "Date and time when a transaction entry is posted to an account on the account servicer's books.\nUsage: Booking date is the expected booking date, unless the status is booked, in which case it is the actual booking date.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
)

export type BookingDateTime = typeof BookingDateTimeSchema.infer

export const BuildingNumberSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
  .describe('Number that identifies the position of a building on a street.')

export type BuildingNumber = typeof BuildingNumberSchema.infer

export const CountryCodeSchema = type('string')
  .and(/^[A-Z]{2,2}$/)
  .describe('Nation with its own government, occupying a particular territory.')

export type CountryCode = typeof CountryCodeSchema.infer

export const CountrySubDivisionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe('Identifies a subdivision of a country eg, state, region, county.')

export type CountrySubDivision = typeof CountrySubDivisionSchema.infer

export const CreationDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
)

export type CreationDateTime = typeof CreationDateTimeSchema.infer

export const DateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'Date and time associated with the date time type.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
)

export type DateTime = typeof DateTimeSchema.infer

export const DebtorReferenceSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe(
    'A reference value provided by the PSU to the PISP while setting up the scheduled payment.',
  )

export type DebtorReference = typeof DebtorReferenceSchema.infer

export const Description0Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe('Specifies the description of the account type.')

export type Description0 = typeof Description0Schema.infer

export const Description1Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe('Description that may be available for the statement fee.')

export type Description1 = typeof Description1Schema.infer

export const Description2Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe('Description that may be available for the statement interest.')

export type Description2 = typeof Description2Schema.infer

export const Description3Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
  .describe('Description to describe the purpose of the code')

export type Description3 = typeof Description3Schema.infer

export const DirectDebitIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
  .describe(
    'A unique and immutable identifier used to identify the direct debit resource. This identifier has no meaning to the account owner.',
  )

export type DirectDebitId = typeof DirectDebitIdSchema.infer

export const EmailAddressSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe('Address for electronic mail (e-mail).')

export type EmailAddress = typeof EmailAddressSchema.infer

export const EndDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'Date and time at which the statement period ends.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
)

export type EndDateTime = typeof EndDateTimeSchema.infer

export const FileSchema = type({})

export type File = typeof FileSchema.infer

export const FinalPaymentDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
)

export type FinalPaymentDateTime = typeof FinalPaymentDateTimeSchema.infer

export const FirstPaymentDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
)

export type FirstPaymentDateTime = typeof FirstPaymentDateTimeSchema.infer

export const Frequency0Schema = type('string')
  .and(
    /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
  )
  .describe(
    'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED)\nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
  )

export type Frequency0 = typeof Frequency0Schema.infer

export const Frequency1Schema = type('string')
  .and(
    /^(NotKnown)$|^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
  )
  .describe(
    'Individual Definitions:\nNotKnown - Not Known\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlDay - An interval specified in number of calendar days (02 to 31)\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-05 to -01, 01 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED)\nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December.\nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December.\nIndividual Patterns:\nNotKnown (ScheduleCode)\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlDay:NoOfDay (ScheduleCode + NoOfDay)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nNotKnown\nEvryDay\nEvryWorkgDay\nIntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1])\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(NotKnown)$|^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
  )

export type Frequency1 = typeof Frequency1Schema.infer

export const FullLegalNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
  .describe('Specifies a character string with a maximum length of 350 characters.')

export type FullLegalName = typeof FullLegalNameSchema.infer

export const ISODateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
)

export type ISODateTime = typeof ISODateTimeSchema.infer

export const Identification0Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe(
    'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
  )

export type Identification0 = typeof Identification0Schema.infer

export const Identification1Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe('Unique and unambiguous identification of the servicing institution.')

export type Identification1 = typeof Identification1Schema.infer

export const Identification2Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe(
    'Unique and unambiguous identification of a financial institution or a branch of a financial institution.',
  )

export type Identification2 = typeof Identification2Schema.infer

export const LastPaymentDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'The date on which the last (most recent) payment for a Standing Order schedule was made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
)

export type LastPaymentDateTime = typeof LastPaymentDateTimeSchema.infer

export const LinksSchema = type({
  'First?': 'string.url',
  'Last?': 'string.url',
  'Next?': 'string.url',
  'Prev?': 'string.url',
  Self: 'string.url',
  '+': 'reject',
}).describe('Links relevant to the payload')

export type Links = typeof LinksSchema.infer

export const MandateIdentificationSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe(
    'Direct Debit reference. For AUDDIS service users provide Core Reference. For non AUDDIS service users provide Core reference if possible or last used reference.',
  )

export type MandateIdentification = typeof MandateIdentificationSchema.infer

export const MaturityDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'Maturity date of the account.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
)

export type MaturityDate = typeof MaturityDateSchema.infer

export const MetaSchema = type({
  'FirstAvailableDateTime?': ISODateTimeSchema,
  'LastAvailableDateTime?': ISODateTimeSchema,
  'TotalPages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).describe('Meta Data relevant to the payload')

export type Meta = typeof MetaSchema.infer

export const ModelSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type Model = typeof ModelSchema.infer

export const Name0Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
  .describe(
    "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
  )

export type Name0 = typeof Name0Schema.infer

export const Name1Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
  .describe('Name by which an agent is known and which is usually used to identify that agent.')

export type Name1 = typeof Name1Schema.infer

export const Name2Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
  .describe('Name of Service User.')

export type Name2 = typeof Name2Schema.infer

export const Name3Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
  .describe('Name by which a party is known and which is usually used to identify that party.')

export type Name3 = typeof Name3Schema.infer

export const Name4Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
  .describe('Long name associated with the code')

export type Name4 = typeof Name4Schema.infer

export const NextPaymentDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'The date on which the next payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
)

export type NextPaymentDateTime = typeof NextPaymentDateTimeSchema.infer

export const NicknameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
  .describe(
    'The nickname of the account, assigned by the account owner in order to provide an additional means of identification of the account.',
  )

export type Nickname = typeof NicknameSchema.infer

export const NumberOfPaymentsSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe(
    'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
  )

export type NumberOfPayments = typeof NumberOfPaymentsSchema.infer

export const Number0Schema = type('number.integer').describe(
  'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it�s part of a government scheme, or whether the rate may vary dependent on the applicant�s circumstances.',
)

export type Number0 = typeof Number0Schema.infer

export const Number1Schema = type('number.integer').describe(
  'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
)

export type Number1 = typeof Number1Schema.infer

export const OBExternalAccountIdentification4CodeSchema = type('string').describe(
  'Name of the identification scheme, in a coded form as published in an external list.',
)

export type OBExternalAccountIdentification4Code =
  typeof OBExternalAccountIdentification4CodeSchema.infer

export const SecondaryIdentificationSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'))
  .describe(
    'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
  )

export type SecondaryIdentification = typeof SecondaryIdentificationSchema.infer

export const OBExternalAccountSubType1CodeSchema = type(
  "'ChargeCard' | 'CreditCard' | 'CurrentAccount' | 'EMoney' | 'Loan' | 'Mortgage' | 'PrePaidCard' | 'Savings'",
).describe('Specifies the sub type of account (product family group).')

export type OBExternalAccountSubType1Code = typeof OBExternalAccountSubType1CodeSchema.infer

export const OBExternalAccountType1CodeSchema = type("'Business' | 'Personal'").describe(
  'Specifies the type of account (personal or business).',
)

export type OBExternalAccountType1Code = typeof OBExternalAccountType1CodeSchema.infer

export const OBExternalFinancialInstitutionIdentification4CodeSchema = type('string').describe(
  'Name of the identification scheme, in a coded form as published in an external list.',
)

export type OBExternalFinancialInstitutionIdentification4Code =
  typeof OBExternalFinancialInstitutionIdentification4CodeSchema.infer

export const OBBranchAndFinancialInstitutionIdentification50Schema = type({
  Identification: Identification1Schema,
  SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema,
}).describe(
  'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.',
)

export type OBBranchAndFinancialInstitutionIdentification50 =
  typeof OBBranchAndFinancialInstitutionIdentification50Schema.infer

export const OBAccountStatus1CodeSchema = type(
  "'Deleted' | 'Disabled' | 'Enabled' | 'Pending' | 'ProForma'",
).describe('Specifies the status of account resource in code form.')

export type OBAccountStatus1Code = typeof OBAccountStatus1CodeSchema.infer

export const StatusUpdateDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
)

export type StatusUpdateDateTime = typeof StatusUpdateDateTimeSchema.infer

export const OBAccount4Schema = type({
  'Account?': type(
    type({
      Identification: Identification0Schema,
      'Name?': Name0Schema,
      SchemeName: OBExternalAccountIdentification4CodeSchema,
      'SecondaryIdentification?': SecondaryIdentificationSchema,
    }).describe('Provides the details to identify an account.'),
  ).array(),
  AccountId: AccountIdSchema,
  AccountSubType: OBExternalAccountSubType1CodeSchema,
  AccountType: OBExternalAccountType1CodeSchema,
  Currency: ActiveOrHistoricCurrencyCode0Schema,
  'Description?': Description0Schema,
  'Nickname?': NicknameSchema,
  'Servicer?': OBBranchAndFinancialInstitutionIdentification50Schema,
  'Status?': OBAccountStatus1CodeSchema,
  'StatusUpdateDateTime?': StatusUpdateDateTimeSchema,
}).describe('Unambiguous identification of the account to which credit and debit entries are made.')

export type OBAccount4 = typeof OBAccount4Schema.infer

export const OBAccount4BasicSchema = type({
  AccountId: AccountIdSchema,
  AccountSubType: OBExternalAccountSubType1CodeSchema,
  AccountType: OBExternalAccountType1CodeSchema,
  Currency: ActiveOrHistoricCurrencyCode0Schema,
  'Description?': Description0Schema,
  'Nickname?': NicknameSchema,
  'Status?': OBAccountStatus1CodeSchema,
  'StatusUpdateDateTime?': StatusUpdateDateTimeSchema,
}).describe('Unambiguous identification of the account to which credit and debit entries are made.')

export type OBAccount4Basic = typeof OBAccount4BasicSchema.infer

export const OBAccount4DetailSchema = type({
  Account: type(
    type({
      Identification: Identification0Schema,
      'Name?': Name0Schema,
      SchemeName: OBExternalAccountIdentification4CodeSchema,
      'SecondaryIdentification?': SecondaryIdentificationSchema,
    }).describe('Provides the details to identify an account.'),
  ).array(),
  AccountId: AccountIdSchema,
  AccountSubType: OBExternalAccountSubType1CodeSchema,
  AccountType: OBExternalAccountType1CodeSchema,
  Currency: ActiveOrHistoricCurrencyCode0Schema,
  'Description?': Description0Schema,
  'Nickname?': NicknameSchema,
  'Servicer?': OBBranchAndFinancialInstitutionIdentification50Schema,
  'Status?': OBAccountStatus1CodeSchema,
  'StatusUpdateDateTime?': StatusUpdateDateTimeSchema,
}).describe('Unambiguous identification of the account to which credit and debit entries are made.')

export type OBAccount4Detail = typeof OBAccount4DetailSchema.infer

export const OpeningDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'Date on which the account and related basic services are effectively operational for the account owner.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
)

export type OpeningDate = typeof OpeningDateSchema.infer

export const OBExternalSwitchStatusCodeSchema = type('string').describe(
  'Specifies the switch status for the account, in a coded form.',
)

export type OBExternalSwitchStatusCode = typeof OBExternalSwitchStatusCodeSchema.infer

export const OBAccount6Schema = type({
  'Account?': type(
    type({
      Identification: Identification0Schema,
      'Name?': Name0Schema,
      SchemeName: OBExternalAccountIdentification4CodeSchema,
      'SecondaryIdentification?': SecondaryIdentificationSchema,
    }).describe('Provides the details to identify an account.'),
  ).array(),
  AccountId: AccountIdSchema,
  'AccountSubType?': OBExternalAccountSubType1CodeSchema,
  'AccountType?': OBExternalAccountType1CodeSchema,
  'Currency?': ActiveOrHistoricCurrencyCode0Schema,
  'Description?': Description0Schema,
  'MaturityDate?': MaturityDateSchema,
  'Nickname?': NicknameSchema,
  'OpeningDate?': OpeningDateSchema,
  'Servicer?': OBBranchAndFinancialInstitutionIdentification50Schema,
  'Status?': OBAccountStatus1CodeSchema,
  'StatusUpdateDateTime?': StatusUpdateDateTimeSchema,
  'SwitchStatus?': OBExternalSwitchStatusCodeSchema,
  '+': 'reject',
}).describe(
  'Unambiguous identification of the account to which credit and debit entries are made. The following fields are optional only for accounts that are switched:\n\n  * Data.Currency  \n  * Data.AccountType  \n  * Data.AccountSubType\n\nFor all other accounts, the fields must be populated by the ASPSP.',
)

export type OBAccount6 = typeof OBAccount6Schema.infer

export const OBAccount6BasicSchema = type({
  AccountId: AccountIdSchema,
  AccountSubType: OBExternalAccountSubType1CodeSchema,
  AccountType: OBExternalAccountType1CodeSchema,
  Currency: ActiveOrHistoricCurrencyCode0Schema,
  'Description?': Description0Schema,
  'MaturityDate?': MaturityDateSchema,
  'Nickname?': NicknameSchema,
  'OpeningDate?': OpeningDateSchema,
  'Status?': OBAccountStatus1CodeSchema,
  'StatusUpdateDateTime?': StatusUpdateDateTimeSchema,
  'SwitchStatus?': OBExternalSwitchStatusCodeSchema,
  '+': 'reject',
}).describe('Unambiguous identification of the account to which credit and debit entries are made.')

export type OBAccount6Basic = typeof OBAccount6BasicSchema.infer

export const OBAccount6DetailSchema = type({
  Account: type(
    type({
      Identification: Identification0Schema,
      'Name?': Name0Schema,
      SchemeName: OBExternalAccountIdentification4CodeSchema,
      'SecondaryIdentification?': SecondaryIdentificationSchema,
    }).describe('Provides the details to identify an account.'),
  ).array(),
  AccountId: AccountIdSchema,
  AccountSubType: OBExternalAccountSubType1CodeSchema,
  AccountType: OBExternalAccountType1CodeSchema,
  Currency: ActiveOrHistoricCurrencyCode0Schema,
  'Description?': Description0Schema,
  'MaturityDate?': MaturityDateSchema,
  'Nickname?': NicknameSchema,
  'OpeningDate?': OpeningDateSchema,
  'Servicer?': OBBranchAndFinancialInstitutionIdentification50Schema,
  'Status?': OBAccountStatus1CodeSchema,
  'StatusUpdateDateTime?': StatusUpdateDateTimeSchema,
  'SwitchStatus?': OBExternalSwitchStatusCodeSchema,
  '+': 'reject',
}).describe('Unambiguous identification of the account to which credit and debit entries are made.')

export type OBAccount6Detail = typeof OBAccount6DetailSchema.infer

export const OBActiveCurrencyAndAmountSimpleTypeSchema = type('string')
  .and(/^\d{1,13}$|^\d{1,13}\.\d{1,5}$/)
  .describe(
    'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
  )

export type OBActiveCurrencyAndAmountSimpleType =
  typeof OBActiveCurrencyAndAmountSimpleTypeSchema.infer

export const OBActiveOrHistoricCurrencyAndAmount0Schema = type({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).describe('The amount of the most recent direct debit collection.')

export type OBActiveOrHistoricCurrencyAndAmount0 =
  typeof OBActiveOrHistoricCurrencyAndAmount0Schema.infer

export const OBActiveOrHistoricCurrencyAndAmount1Schema = type({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).describe(
  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
)

export type OBActiveOrHistoricCurrencyAndAmount1 =
  typeof OBActiveOrHistoricCurrencyAndAmount1Schema.infer

export const OBActiveOrHistoricCurrencyAndAmount10Schema = type({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).describe('Transaction charges to be paid by the charge bearer.')

export type OBActiveOrHistoricCurrencyAndAmount10 =
  typeof OBActiveOrHistoricCurrencyAndAmount10Schema.infer

export const OBActiveOrHistoricCurrencyAndAmount11Schema = type({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).describe('The amount of the last (most recent) Standing Order instruction.')

export type OBActiveOrHistoricCurrencyAndAmount11 =
  typeof OBActiveOrHistoricCurrencyAndAmount11Schema.infer

export const OBActiveOrHistoricCurrencyAndAmount2Schema = type({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).describe('The amount of the first Standing Order')

export type OBActiveOrHistoricCurrencyAndAmount2 =
  typeof OBActiveOrHistoricCurrencyAndAmount2Schema.infer

export const OBActiveOrHistoricCurrencyAndAmount3Schema = type({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).describe('The amount of the next Standing Order.')

export type OBActiveOrHistoricCurrencyAndAmount3 =
  typeof OBActiveOrHistoricCurrencyAndAmount3Schema.infer

export const OBActiveOrHistoricCurrencyAndAmount4Schema = type({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).describe('The amount of the final Standing Order')

export type OBActiveOrHistoricCurrencyAndAmount4 =
  typeof OBActiveOrHistoricCurrencyAndAmount4Schema.infer

export const OBActiveOrHistoricCurrencyAndAmount5Schema = type({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).describe('Amount of money associated with the statement benefit type.')

export type OBActiveOrHistoricCurrencyAndAmount5 =
  typeof OBActiveOrHistoricCurrencyAndAmount5Schema.infer

export const OBActiveOrHistoricCurrencyAndAmount6Schema = type({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).describe('Amount of money associated with the statement fee type.')

export type OBActiveOrHistoricCurrencyAndAmount6 =
  typeof OBActiveOrHistoricCurrencyAndAmount6Schema.infer

export const OBActiveOrHistoricCurrencyAndAmount7Schema = type({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).describe('Amount of money associated with the statement interest amount type.')

export type OBActiveOrHistoricCurrencyAndAmount7 =
  typeof OBActiveOrHistoricCurrencyAndAmount7Schema.infer

export const OBActiveOrHistoricCurrencyAndAmount8Schema = type({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).describe('Amount of money associated with the amount type.')

export type OBActiveOrHistoricCurrencyAndAmount8 =
  typeof OBActiveOrHistoricCurrencyAndAmount8Schema.infer

export const OBActiveOrHistoricCurrencyAndAmount9Schema = type({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCode1Schema,
}).describe('Amount of money in the cash transaction entry.')

export type OBActiveOrHistoricCurrencyAndAmount9 =
  typeof OBActiveOrHistoricCurrencyAndAmount9Schema.infer

export const OBAddressTypeCodeSchema = type(
  "'Business' | 'Correspondence' | 'DeliveryTo' | 'MailTo' | 'POBox' | 'Postal' | 'Residential' | 'Statement'",
).describe('Identifies the nature of the postal address.')

export type OBAddressTypeCode = typeof OBAddressTypeCodeSchema.infer

export const OBBCAData1Schema = type({
  'CreditInterest?': type({
    TierBandSet: type(
      type(
        type({
          'CalculationMethod?': type("'Compound' | 'SimpleInterest'").describe(
            'Methods of calculating interest',
          ),
          Destination: type("'PayAway' | 'SelfCredit'").describe(
            'Describes whether accrued interest is payable only to the BCA or to another bank account',
          ),
          'Notes?': type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
              )
              .describe('maxLength 2000 text'),
          )
            .array()
            .describe('Optional additional notes to supplement the Tier Band Set details'),
          TierBand: type(
            type(
              type({
                AER: type('string')
                  .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                  .describe(
                    'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \n\nRead more: Annual Equivalent Rate (AER) http://www.investopedia.com/terms/a/aer.asp#ixzz4gfR7IO1A',
                  ),
                ApplicationFrequency: type(
                  "'Daily' | 'HalfYearly' | 'Monthly' | 'Other' | 'Quarterly' | 'PerStatementDate' | 'Weekly' | 'Yearly'",
                ).describe(
                  "How often is interest applied to the BCA for this tier/band i.e. how often the financial institution pays accumulated interest to the customer's BCA.",
                ),
                'BankInterestRate?': type('string')
                  .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                  .describe('Bank Interest for the BCA product'),
                'BankInterestRateType?': type("'Gross' | 'Other'").describe(
                  'Interest rate types, other than AER, which financial institutions may use to describe the annual interest rate payable to the BCA.',
                ),
                'CalculationFrequency?': type(
                  "'Daily' | 'HalfYearly' | 'Monthly' | 'Other' | 'Quarterly' | 'PerStatementDate' | 'Weekly' | 'Yearly'",
                ).describe('How often is credit interest calculated for the account.'),
                'DepositInterestAppliedCoverage?': type("'Banded' | 'Tiered' | 'Whole'").describe(
                  'Amount on which Interest applied.',
                ),
                FixedVariableInterestRateType: type("'Fixed' | 'Variable'").describe(
                  'Type of interest rate, Fixed or Variable',
                ),
                'Identification?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
                  )
                  .describe('Unique and unambiguous identification of a  Tier Band for a BCA.'),
                'Notes?': type(
                  type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                    )
                    .describe('maxLength 2000 text'),
                )
                  .array()
                  .describe('Optional additional notes to supplement the Tier Band details'),
                'OtherApplicationFrequency?': type({
                  'Code?': type('string')
                    .and(/^\w{0,4}$/)
                    .narrow(
                      (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                    )
                    .describe(
                      'The four letter Mnemonic used within an XML file to identify a code',
                    ),
                  Description: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                    )
                    .describe('Description to describe the purpose of the code'),
                  Name: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                    )
                    .describe('Long name associated with the code'),
                  '+': 'reject',
                }).describe(
                  'Other application frequencies that are not available in the standard code list',
                ),
                'OtherBankInterestType?': type({
                  'Code?': type('string')
                    .and(/^\w{0,4}$/)
                    .narrow(
                      (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                    )
                    .describe(
                      'The four letter Mnemonic used within an XML file to identify a code',
                    ),
                  Description: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                    )
                    .describe('Description to describe the purpose of the code'),
                  Name: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                    )
                    .describe('Long name associated with the code'),
                  '+': 'reject',
                }).describe(
                  'Other interest rate types which are not available in the standard code list',
                ),
                'OtherCalculationFrequency?': type({
                  'Code?': type('string')
                    .and(/^\w{0,4}$/)
                    .narrow(
                      (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                    )
                    .describe(
                      'The four letter Mnemonic used within an XML file to identify a code',
                    ),
                  Description: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                    )
                    .describe('Description to describe the purpose of the code'),
                  Name: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                    )
                    .describe('Long name associated with the code'),
                  '+': 'reject',
                }).describe(
                  'Other calculation frequency which is not available in the standard code set.',
                ),
                'TierValueMaximum?': type('string')
                  .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                  .describe('Maximum deposit value for which the credit interest tier applies.'),
                TierValueMinimum: type('string')
                  .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                  .describe('Minimum deposit value for which the credit interest tier applies.'),
              }).describe('Tier Band Details'),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .describe('Tier Band Details'),
          TierBandMethod: type("'Banded' | 'Tiered' | 'Whole'").describe(
            'The methodology of how credit interest is paid/applied. It can be:-\n\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n\n3. Whole\nThe same interest rate is applied irrespective of the BCA balance',
          ),
        }).describe('The group of tiers or bands for which credit interest can be applied.'),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .describe('The group of tiers or bands for which credit interest can be applied.'),
    '+': 'reject',
  }).describe('Details about the interest that may be payable to the BCA account holders'),
  'OtherFeesCharges?': type(
    type({
      'FeeChargeCap?': type(
        type({
          'CappingPeriod?': type(
            "'Day' | 'Half Year' | 'Month' | 'Quarter' | 'Week' | 'Year'",
          ).describe('Period e.g. day, week, month etc. for which the fee/charge is capped'),
          'FeeCapAmount?': type('string')
            .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
            .describe(
              'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
            ),
          'FeeCapOccurrence?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
            ),
          FeeType: type(
            type(
              type(
                "'Other' | 'ServiceCAccountFee' | 'ServiceCAccountFeeMonthly' | 'ServiceCAccountFeeQuarterly' | 'ServiceCFixedTariff' | 'ServiceCBusiDepAccBreakage' | 'ServiceCMinimumMonthlyFee' | 'ServiceCOther'",
              ).describe('Fee/charge type which is being capped'),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .describe('Fee/charge type which is being capped'),
          MinMaxType: type("'Minimum' | 'Maximum'").describe('Min Max type'),
          'Notes?': type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
              )
              .describe('maxLength 2000 text'),
          )
            .array()
            .describe('Free text for adding  extra details for fee charge cap'),
          'OtherFeeType?': type(
            type({
              'Code?': type('string')
                .and(/^\w{0,4}$/)
                .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
                .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
                .describe('The four letter Mnemonic used within an XML file to identify a code'),
              Description: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                )
                .describe('Description to describe the purpose of the code'),
              Name: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                )
                .describe('Long name associated with the code'),
            }).describe('Other fee type code which is not available in the standard code set'),
          )
            .array()
            .describe('Other fee type code which is not available in the standard code set'),
        }).describe(
          'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
        ),
      )
        .array()
        .describe(
          'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
        ),
      FeeChargeDetail: type(
        type(
          type({
            ApplicationFrequency: type
              .enumerated(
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
              )
              .describe('How frequently the fee/charge is applied to the account'),
            'CalculationFrequency?': type
              .enumerated(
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
              )
              .describe('How frequently the fee/charge is calculated'),
            'FeeAmount?': type('string')
              .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
              .describe(
                'Fee Amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
              ),
            'FeeApplicableRange?': type({
              'MaximumAmount?': type('string')
                .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                .describe(
                  'Maximum Amount on which fee is applicable (where it is expressed as an amount)',
                ),
              'MaximumRate?': type('string')
                .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                .describe(
                  'Maximum rate on which fee/charge is applicable(where it is expressed as an rate)',
                ),
              'MinimumAmount?': type('string')
                .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                .describe(
                  'Minimum Amount on which fee/charge is applicable (where it is expressed as an amount)',
                ),
              'MinimumRate?': type('string')
                .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                .describe(
                  'Minimum rate on which fee/charge is applicable(where it is expressed as an rate)',
                ),
              '+': 'reject',
            }).describe('Range or amounts or rates for which the fee/charge applies'),
            FeeCategory: type("'Other' | 'Servicing'").describe(
              'Categorisation of fees and charges into standard categories.',
            ),
            'FeeChargeCap?': type(
              type({
                'CappingPeriod?': type(
                  "'Day' | 'Half Year' | 'Month' | 'Quarter' | 'Week' | 'Year'",
                ).describe('Period e.g. day, week, month etc. for which the fee/charge is capped'),
                'FeeCapAmount?': type('string')
                  .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                  .describe(
                    'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                  ),
                'FeeCapOccurrence?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe(
                    'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                  ),
                FeeType: type(
                  type(
                    type(
                      "'Other' | 'ServiceCAccountFee' | 'ServiceCAccountFeeMonthly' | 'ServiceCAccountFeeQuarterly' | 'ServiceCFixedTariff' | 'ServiceCBusiDepAccBreakage' | 'ServiceCMinimumMonthlyFee' | 'ServiceCOther'",
                    ).describe('Fee/charge type which is being capped'),
                  ).array(),
                )
                  .and(type('unknown[] >= 1'))
                  .describe('Fee/charge type which is being capped'),
                MinMaxType: type("'Minimum' | 'Maximum'").describe('Min Max type'),
                'Notes?': type(
                  type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                    )
                    .describe('maxLength 2000 text'),
                )
                  .array()
                  .describe('Free text for adding  extra details for fee charge cap'),
                'OtherFeeType?': type(
                  type({
                    'Code?': type('string')
                      .and(/^\w{0,4}$/)
                      .narrow(
                        (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                      )
                      .narrow(
                        (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                      )
                      .describe(
                        'The four letter Mnemonic used within an XML file to identify a code',
                      ),
                    Description: type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                      )
                      .describe('Description to describe the purpose of the code'),
                    Name: type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                      )
                      .describe('Long name associated with the code'),
                  }).describe(
                    'Other fee type code which is not available in the standard code set',
                  ),
                )
                  .array()
                  .describe('Other fee type code which is not available in the standard code set'),
              }).describe(
                'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
              ),
            )
              .array()
              .describe(
                'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
              ),
            'FeeRate?': type('string')
              .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
              .describe(
                'Rate charged for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
              ),
            'FeeRateType?': type("'Gross' | 'Other'").describe(
              'Rate type for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
            ),
            FeeType: type(
              "'Other' | 'ServiceCAccountFee' | 'ServiceCAccountFeeMonthly' | 'ServiceCAccountFeeQuarterly' | 'ServiceCFixedTariff' | 'ServiceCBusiDepAccBreakage' | 'ServiceCMinimumMonthlyFee' | 'ServiceCOther'",
            ).describe('Fee/Charge Type'),
            'NegotiableIndicator?': type('boolean').describe(
              'Fee/charge which is usually negotiable rather than a fixed amount',
            ),
            'Notes?': type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                )
                .describe('maxLength 2000 text'),
            )
              .array()
              .describe('Optional additional notes to supplement the fee/charge details.'),
            'OtherApplicationFrequency?': type({
              'Code?': type('string')
                .and(/^\w{0,4}$/)
                .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
                .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
                .describe('The four letter Mnemonic used within an XML file to identify a code'),
              Description: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                )
                .describe('Description to describe the purpose of the code'),
              Name: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                )
                .describe('Long name associated with the code'),
              '+': 'reject',
            }).describe('Other application frequencies not covered in the standard code list'),
            'OtherCalculationFrequency?': type({
              'Code?': type('string')
                .and(/^\w{0,4}$/)
                .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
                .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
                .describe('The four letter Mnemonic used within an XML file to identify a code'),
              Description: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                )
                .describe('Description to describe the purpose of the code'),
              Name: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                )
                .describe('Long name associated with the code'),
              '+': 'reject',
            }).describe('Other calculation frequency which is not available in standard code set.'),
            'OtherFeeCategoryType?': type({
              'Code?': type('string')
                .and(/^\w{0,4}$/)
                .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
                .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
                .describe('The four letter Mnemonic used within an XML file to identify a code'),
              Description: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                )
                .describe('Description to describe the purpose of the code'),
              Name: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                )
                .describe('Long name associated with the code'),
              '+': 'reject',
            }),
            'OtherFeeRateType?': type({
              'Code?': type('string')
                .and(/^\w{0,4}$/)
                .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
                .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
                .describe('The four letter Mnemonic used within an XML file to identify a code'),
              Description: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                )
                .describe('Description to describe the purpose of the code'),
              Name: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                )
                .describe('Long name associated with the code'),
              '+': 'reject',
            }).describe('Other fee rate type which is not available in the standard code set'),
            'OtherFeeType?': type({
              'Code?': type('string')
                .and(/^\w{0,4}$/)
                .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
                .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
                .describe('The four letter Mnemonic used within an XML file to identify a code'),
              Description: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                )
                .describe('Description to describe the purpose of the code'),
              FeeCategory: type("'Other' | 'Servicing'").describe(
                'Categorisation of fees and charges into standard categories.',
              ),
              Name: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                )
                .describe('Long name associated with the code'),
              '+': 'reject',
            }).describe('Other Fee/charge type which is not available in the standard code set'),
          }).describe('Other fees/charges details'),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .describe('Other fees/charges details'),
      'OtherTariffType?': type({
        'Code?': type('string')
          .and(/^\w{0,4}$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
          .describe('The four letter Mnemonic used within an XML file to identify a code'),
        Description: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe('Description to describe the purpose of the code'),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
          .describe('Long name associated with the code'),
        '+': 'reject',
      }).describe('Other tariff type which is not in the standard list.'),
      'TariffName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
        .describe('Name of the tariff'),
      'TariffType?': type("'Electronic' | 'Mixed' | 'Other'").describe(
        'TariffType which defines the fee and charges.',
      ),
    }).describe(
      'Contains details of fees and charges which are not associated with either Overdraft or features/benefits',
    ),
  )
    .array()
    .describe(
      'Contains details of fees and charges which are not associated with either Overdraft or features/benefits',
    ),
  'Overdraft?': type({
    'Notes?': type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
        .describe('maxLength 2000 text'),
    )
      .array()
      .describe('Associated Notes about the overdraft rates'),
    OverdraftTierBandSet: type(
      type(
        type({
          'AuthorisedIndicator?': type('boolean').describe(
            'Indicates if the Overdraft is authorised (Y) or unauthorised (N)',
          ),
          'BufferAmount?': type('string')
            .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
            .describe(
              'When a customer exceeds their credit limit, a financial institution will not charge the customer unauthorised overdraft charges if they do not exceed by more than the buffer amount. Note: Authorised overdraft charges may still apply.',
            ),
          'Identification?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
            .describe(
              'Unique and unambiguous identification of a  Tier Band for a overdraft product.',
            ),
          'Notes?': type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
              )
              .describe('maxLength 2000 text'),
          )
            .array()
            .describe(
              'Optional additional notes to supplement the overdraft Tier Band Set details',
            ),
          'OverdraftFeesCharges?': type(
            type({
              'OverdraftFeeChargeCap?': type(
                type({
                  'CappingPeriod?': type(
                    "'Day' | 'Half Year' | 'Month' | 'Quarter' | 'Week' | 'Year'",
                  ).describe(
                    'Period e.g. day, week, month etc. for which the fee/charge is capped',
                  ),
                  'FeeCapAmount?': type('string')
                    .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                    .describe('Cap amount charged for a fee/charge'),
                  'FeeCapOccurrence?': type('number')
                    .atLeast(-3.4028234663852886e38)
                    .atMost(3.4028234663852886e38)
                    .describe(
                      'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                    ),
                  FeeType: type(
                    type(
                      type(
                        "'ArrangedOverdraft' | 'AnnualReview' | 'EmergencyBorrowing' | 'BorrowingItem' | 'OverdraftRenewal' | 'OverdraftSetup' | 'Surcharge' | 'TempOverdraft' | 'UnauthorisedBorrowing' | 'UnauthorisedPaidTrans' | 'Other' | 'UnauthorisedUnpaidTrans'",
                      ).describe('Overdraft fee type'),
                    ).array(),
                  )
                    .and(type('unknown[] >= 1'))
                    .describe('Fee/charge type which is being capped'),
                  MinMaxType: type("'Minimum' | 'Maximum'").describe('Min Max type'),
                  'Notes?': type(
                    type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                      )
                      .describe('maxLength 2000 text'),
                  )
                    .array()
                    .describe('Notes related to Overdraft fee charge cap'),
                  'OtherFeeType?': type(
                    type({
                      'Code?': type('string')
                        .and(/^\w{0,4}$/)
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                        )
                        .describe(
                          'The four letter Mnemonic used within an XML file to identify a code',
                        ),
                      Description: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                        )
                        .describe('Description to describe the purpose of the code'),
                      Name: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                        )
                        .describe('Long name associated with the code'),
                    }).describe(
                      'Other fee type code which is not available in the standard code set',
                    ),
                  )
                    .array()
                    .describe(
                      'Other fee type code which is not available in the standard code set',
                    ),
                }).describe(
                  'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                ),
              )
                .array()
                .describe(
                  'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                ),
              OverdraftFeeChargeDetail: type(
                type(
                  type({
                    ApplicationFrequency: type
                      .enumerated(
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
                      )
                      .describe(
                        'Frequency at which the overdraft charge is applied to the account',
                      ),
                    'CalculationFrequency?': type
                      .enumerated(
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
                      )
                      .describe(
                        'How often is the overdraft fee/charge calculated for the account.',
                      ),
                    'FeeAmount?': type('string')
                      .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                      .describe(
                        'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                      ),
                    'FeeRate?': type('string')
                      .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                      .describe(
                        'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                      ),
                    'FeeRateType?': type("'Gross' | 'Other'").describe(
                      'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                    ),
                    FeeType: type(
                      "'ArrangedOverdraft' | 'AnnualReview' | 'EmergencyBorrowing' | 'BorrowingItem' | 'OverdraftRenewal' | 'OverdraftSetup' | 'Surcharge' | 'TempOverdraft' | 'UnauthorisedBorrowing' | 'UnauthorisedPaidTrans' | 'Other' | 'UnauthorisedUnpaidTrans'",
                    ).describe('Overdraft fee type'),
                    'IncrementalBorrowingAmount?': type('string')
                      .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                      .describe(
                        'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                      ),
                    'NegotiableIndicator?': type('boolean').describe(
                      'Indicates whether fee and charges are negotiable',
                    ),
                    'Notes?': type(
                      type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                        )
                        .describe('maxLength 2000 text'),
                    )
                      .array()
                      .describe(
                        'Free text for capturing any other info related to Overdraft Fees Charge Details',
                      ),
                    'OtherApplicationFrequency?': type({
                      'Code?': type('string')
                        .and(/^\w{0,4}$/)
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                        )
                        .describe(
                          'The four letter Mnemonic used within an XML file to identify a code',
                        ),
                      Description: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                        )
                        .describe('Description to describe the purpose of the code'),
                      Name: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                        )
                        .describe('Long name associated with the code'),
                      '+': 'reject',
                    }).describe(
                      'Other application frequencies that are not available in the standard code list',
                    ),
                    'OtherCalculationFrequency?': type({
                      'Code?': type('string')
                        .and(/^\w{0,4}$/)
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                        )
                        .describe(
                          'The four letter Mnemonic used within an XML file to identify a code',
                        ),
                      Description: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                        )
                        .describe('Description to describe the purpose of the code'),
                      Name: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                        )
                        .describe('Long name associated with the code'),
                      '+': 'reject',
                    }).describe(
                      'Other calculation frequency which is not available in the standard code set.',
                    ),
                    'OtherFeeRateType?': type({
                      'Code?': type('string')
                        .and(/^\w{0,4}$/)
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                        )
                        .describe(
                          'The four letter Mnemonic used within an XML file to identify a code',
                        ),
                      Description: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                        )
                        .describe('Description to describe the purpose of the code'),
                      Name: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                        )
                        .describe('Long name associated with the code'),
                      '+': 'reject',
                    }).describe(
                      'Other fee rate type code which is not available in the standard code set',
                    ),
                    'OtherFeeType?': type({
                      'Code?': type('string')
                        .and(/^\w{0,4}$/)
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                        )
                        .describe(
                          'The four letter Mnemonic used within an XML file to identify a code',
                        ),
                      Description: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                        )
                        .describe('Description to describe the purpose of the code'),
                      Name: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                        )
                        .describe('Long name associated with the code'),
                      '+': 'reject',
                    }).describe('Other Fee type which is not available in the standard code set'),
                    'OverdraftControlIndicator?': type('boolean').describe(
                      "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                    ),
                    'OverdraftFeeChargeCap?': type(
                      type({
                        'CappingPeriod?': type(
                          "'Day' | 'Half Year' | 'Month' | 'Quarter' | 'Week' | 'Year'",
                        ).describe(
                          'Period e.g. day, week, month etc. for which the fee/charge is capped',
                        ),
                        'FeeCapAmount?': type('string')
                          .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .describe('Cap amount charged for a fee/charge'),
                        'FeeCapOccurrence?': type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe(
                            'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                          ),
                        FeeType: type(
                          type(
                            type(
                              "'ArrangedOverdraft' | 'AnnualReview' | 'EmergencyBorrowing' | 'BorrowingItem' | 'OverdraftRenewal' | 'OverdraftSetup' | 'Surcharge' | 'TempOverdraft' | 'UnauthorisedBorrowing' | 'UnauthorisedPaidTrans' | 'Other' | 'UnauthorisedUnpaidTrans'",
                            ).describe('Overdraft fee type'),
                          ).array(),
                        )
                          .and(type('unknown[] >= 1'))
                          .describe('Fee/charge type which is being capped'),
                        MinMaxType: type("'Minimum' | 'Maximum'").describe('Min Max type'),
                        'Notes?': type(
                          type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                            )
                            .describe('maxLength 2000 text'),
                        )
                          .array()
                          .describe('Notes related to Overdraft fee charge cap'),
                        'OtherFeeType?': type(
                          type({
                            'Code?': type('string')
                              .and(/^\w{0,4}$/)
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                              )
                              .describe(
                                'The four letter Mnemonic used within an XML file to identify a code',
                              ),
                            Description: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                              )
                              .describe('Description to describe the purpose of the code'),
                            Name: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                              )
                              .describe('Long name associated with the code'),
                          }).describe(
                            'Other fee type code which is not available in the standard code set',
                          ),
                        )
                          .array()
                          .describe(
                            'Other fee type code which is not available in the standard code set',
                          ),
                      }).describe(
                        'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                      ),
                    )
                      .array()
                      .describe(
                        'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                      ),
                  }).describe('Details about the fees/charges'),
                ).array(),
              )
                .and(type('unknown[] >= 1'))
                .describe('Details about the fees/charges'),
            }).describe('Overdraft fees and charges details'),
          )
            .array()
            .describe('Overdraft fees and charges details'),
          OverdraftTierBand: type(
            type(
              type({
                'AgreementLengthMax?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe(
                    'Specifies the maximum length of a band for a fixed overdraft agreement',
                  ),
                'AgreementLengthMin?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38)
                  .describe(
                    'Specifies the minimum length of a band for a fixed overdraft agreement',
                  ),
                'AgreementPeriod?': type(
                  "'Day' | 'Half Year' | 'Month' | 'Quarter' | 'Week' | 'Year'",
                ).describe('Specifies the period of a fixed length overdraft agreement'),
                'BankGuaranteedIndicator?': type('boolean').describe(
                  'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                ),
                'EAR?': type('string')
                  .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                  .describe(
                    'EAR means Effective Annual Rate and/or Equivalent Annual Rate (frequently\nused interchangeably), being the actual annual interest rate of an Overdraft.',
                  ),
                'Identification?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
                  )
                  .describe(
                    'Unique and unambiguous identification of a  Tier Band for a overdraft.',
                  ),
                'Notes?': type(
                  type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                    )
                    .describe('maxLength 2000 text'),
                )
                  .array()
                  .describe('Optional additional notes to supplement the Tier/band details'),
                'OverdraftFeesCharges?': type(
                  type({
                    'OverdraftFeeChargeCap?': type(
                      type({
                        'CappingPeriod?': type(
                          "'Day' | 'Half Year' | 'Month' | 'Quarter' | 'Week' | 'Year'",
                        ).describe(
                          'Period e.g. day, week, month etc. for which the fee/charge is capped',
                        ),
                        'FeeCapAmount?': type('string')
                          .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .describe('Cap amount charged for a fee/charge'),
                        'FeeCapOccurrence?': type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe(
                            'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                          ),
                        FeeType: type(
                          type(
                            type(
                              "'ArrangedOverdraft' | 'AnnualReview' | 'EmergencyBorrowing' | 'BorrowingItem' | 'OverdraftRenewal' | 'OverdraftSetup' | 'Surcharge' | 'TempOverdraft' | 'UnauthorisedBorrowing' | 'UnauthorisedPaidTrans' | 'Other' | 'UnauthorisedUnpaidTrans'",
                            ).describe('Overdraft fee type'),
                          ).array(),
                        )
                          .and(type('unknown[] >= 1'))
                          .describe('Fee/charge type which is being capped'),
                        MinMaxType: type("'Minimum' | 'Maximum'").describe('Min Max type'),
                        'Notes?': type(
                          type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                            )
                            .describe('maxLength 2000 text'),
                        )
                          .array()
                          .describe('Notes related to Overdraft fee charge cap'),
                        'OtherFeeType?': type(
                          type({
                            'Code?': type('string')
                              .and(/^\w{0,4}$/)
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                              )
                              .describe(
                                'The four letter Mnemonic used within an XML file to identify a code',
                              ),
                            Description: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                              )
                              .describe('Description to describe the purpose of the code'),
                            Name: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                              )
                              .describe('Long name associated with the code'),
                          }).describe(
                            'Other fee type code which is not available in the standard code set',
                          ),
                        )
                          .array()
                          .describe(
                            'Other fee type code which is not available in the standard code set',
                          ),
                      }).describe(
                        'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                      ),
                    )
                      .array()
                      .describe(
                        'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                      ),
                    OverdraftFeeChargeDetail: type(
                      type(
                        type({
                          ApplicationFrequency: type
                            .enumerated(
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
                            )
                            .describe(
                              'Frequency at which the overdraft charge is applied to the account',
                            ),
                          'CalculationFrequency?': type
                            .enumerated(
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
                            )
                            .describe(
                              'How often is the overdraft fee/charge calculated for the account.',
                            ),
                          'FeeAmount?': type('string')
                            .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                            .describe(
                              'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                            ),
                          'FeeRate?': type('string')
                            .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                            .describe(
                              'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                            ),
                          'FeeRateType?': type("'Gross' | 'Other'").describe(
                            'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                          ),
                          FeeType: type(
                            "'ArrangedOverdraft' | 'AnnualReview' | 'EmergencyBorrowing' | 'BorrowingItem' | 'OverdraftRenewal' | 'OverdraftSetup' | 'Surcharge' | 'TempOverdraft' | 'UnauthorisedBorrowing' | 'UnauthorisedPaidTrans' | 'Other' | 'UnauthorisedUnpaidTrans'",
                          ).describe('Overdraft fee type'),
                          'IncrementalBorrowingAmount?': type('string')
                            .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                            .describe(
                              'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                            ),
                          'NegotiableIndicator?': type('boolean').describe(
                            'Indicates whether fee and charges are negotiable',
                          ),
                          'Notes?': type(
                            type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                              )
                              .describe('maxLength 2000 text'),
                          )
                            .array()
                            .describe(
                              'Free text for capturing any other info related to Overdraft Fees Charge Details',
                            ),
                          'OtherApplicationFrequency?': type({
                            'Code?': type('string')
                              .and(/^\w{0,4}$/)
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                              )
                              .describe(
                                'The four letter Mnemonic used within an XML file to identify a code',
                              ),
                            Description: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                              )
                              .describe('Description to describe the purpose of the code'),
                            Name: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                              )
                              .describe('Long name associated with the code'),
                            '+': 'reject',
                          }).describe(
                            'Other application frequencies that are not available in the standard code list',
                          ),
                          'OtherCalculationFrequency?': type({
                            'Code?': type('string')
                              .and(/^\w{0,4}$/)
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                              )
                              .describe(
                                'The four letter Mnemonic used within an XML file to identify a code',
                              ),
                            Description: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                              )
                              .describe('Description to describe the purpose of the code'),
                            Name: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                              )
                              .describe('Long name associated with the code'),
                            '+': 'reject',
                          }).describe(
                            'Other calculation frequency which is not available in the standard code set.',
                          ),
                          'OtherFeeRateType?': type({
                            'Code?': type('string')
                              .and(/^\w{0,4}$/)
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                              )
                              .describe(
                                'The four letter Mnemonic used within an XML file to identify a code',
                              ),
                            Description: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                              )
                              .describe('Description to describe the purpose of the code'),
                            Name: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                              )
                              .describe('Long name associated with the code'),
                            '+': 'reject',
                          }).describe(
                            'Other fee rate type code which is not available in the standard code set',
                          ),
                          'OtherFeeType?': type({
                            'Code?': type('string')
                              .and(/^\w{0,4}$/)
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                              )
                              .describe(
                                'The four letter Mnemonic used within an XML file to identify a code',
                              ),
                            Description: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                              )
                              .describe('Description to describe the purpose of the code'),
                            Name: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                              )
                              .describe('Long name associated with the code'),
                            '+': 'reject',
                          }).describe(
                            'Other Fee type which is not available in the standard code set',
                          ),
                          'OverdraftControlIndicator?': type('boolean').describe(
                            "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                          ),
                          'OverdraftFeeChargeCap?': type(
                            type({
                              'CappingPeriod?': type(
                                "'Day' | 'Half Year' | 'Month' | 'Quarter' | 'Week' | 'Year'",
                              ).describe(
                                'Period e.g. day, week, month etc. for which the fee/charge is capped',
                              ),
                              'FeeCapAmount?': type('string')
                                .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                .describe('Cap amount charged for a fee/charge'),
                              'FeeCapOccurrence?': type('number')
                                .atLeast(-3.4028234663852886e38)
                                .atMost(3.4028234663852886e38)
                                .describe(
                                  'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                ),
                              FeeType: type(
                                type(
                                  type(
                                    "'ArrangedOverdraft' | 'AnnualReview' | 'EmergencyBorrowing' | 'BorrowingItem' | 'OverdraftRenewal' | 'OverdraftSetup' | 'Surcharge' | 'TempOverdraft' | 'UnauthorisedBorrowing' | 'UnauthorisedPaidTrans' | 'Other' | 'UnauthorisedUnpaidTrans'",
                                  ).describe('Overdraft fee type'),
                                ).array(),
                              )
                                .and(type('unknown[] >= 1'))
                                .describe('Fee/charge type which is being capped'),
                              MinMaxType: type("'Minimum' | 'Maximum'").describe('Min Max type'),
                              'Notes?': type(
                                type('string')
                                  .narrow(
                                    (data, ctx) =>
                                      [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                  )
                                  .narrow(
                                    (data, ctx) =>
                                      [...data].length <= 2000 ||
                                      ctx.mustBe('at most 2000 characters'),
                                  )
                                  .describe('maxLength 2000 text'),
                              )
                                .array()
                                .describe('Notes related to Overdraft fee charge cap'),
                              'OtherFeeType?': type(
                                type({
                                  'Code?': type('string')
                                    .and(/^\w{0,4}$/)
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length >= 0 ||
                                        ctx.mustBe('at least 0 characters'),
                                    )
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                                    )
                                    .describe(
                                      'The four letter Mnemonic used within an XML file to identify a code',
                                    ),
                                  Description: type('string')
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                    )
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length <= 350 ||
                                        ctx.mustBe('at most 350 characters'),
                                    )
                                    .describe('Description to describe the purpose of the code'),
                                  Name: type('string')
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                    )
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length <= 70 ||
                                        ctx.mustBe('at most 70 characters'),
                                    )
                                    .describe('Long name associated with the code'),
                                }).describe(
                                  'Other fee type code which is not available in the standard code set',
                                ),
                              )
                                .array()
                                .describe(
                                  'Other fee type code which is not available in the standard code set',
                                ),
                            }).describe(
                              'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                            ),
                          )
                            .array()
                            .describe(
                              'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                            ),
                        }).describe('Details about the fees/charges'),
                      ).array(),
                    )
                      .and(type('unknown[] >= 1'))
                      .describe('Details about the fees/charges'),
                  }).describe('Overdraft fees and charges'),
                )
                  .array()
                  .describe('Overdraft fees and charges'),
                'OverdraftInterestChargingCoverage?': type(
                  "'Banded' | 'Tiered' | 'Whole'",
                ).describe(
                  'Refers to which interest rate is applied when interests are tiered. For example, if an overdraft balance is £2k and the interest tiers are:- 0-£500 0.1%, 500-1000 0.2%, 1000-10000 0.5%, then the applicable interest rate could either be 0.5% of the entire balance (since the account balance sits in the top interest tier) or (0.1%*500)+(0.2%*500)+(0.5%*1000). In the 1st situation, we say the interest is applied to the ‘Whole’ of the account balance,  and in the 2nd that it is ‘Tiered’.',
                ),
                'RepresentativeAPR?': type('string')
                  .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                  .describe(
                    'An annual percentage rate (APR) is the annual rate charged for borrowing or earned through an investment. APR is expressed as a percentage that represents the actual yearly cost of funds over the term of a loan. This includes any fees or additional costs associated with the transaction but does not take compounding into account.',
                  ),
                'TierValueMax?': type('string')
                  .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                  .describe('Maximum value of Overdraft Tier/Band'),
                TierValueMin: type('string')
                  .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                  .describe('Minimum value of Overdraft Tier/Band'),
              }).describe('Provides overdraft details for a specific tier or band'),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .describe('Provides overdraft details for a specific tier or band'),
          'OverdraftType?': type("'Committed' | 'OnDemand'").describe(
            "An overdraft can either be 'committed' which means that the facility cannot be withdrawn without reasonable notification before it's agreed end date, or 'on demand' which means that the financial institution can demand repayment at any point in time.",
          ),
          TierBandMethod: type("'Banded' | 'Tiered' | 'Whole'").describe(
            "The methodology of how overdraft is charged. It can be:\n'Whole'  Where the same charge/rate is applied to the entirety of the overdraft balance (where charges are applicable). \n'Tiered' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount tiers defined by the lending financial organisation\n'Banded' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount bands defined by a government organisation.",
          ),
        }).describe('Tier band set details'),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .describe('Tier band set details'),
    '+': 'reject',
  }).describe('Borrowing details'),
  'ProductDetails?': type({
    'FeeFreeLength?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe('The length/duration of the fee free period'),
    'FeeFreeLengthPeriod?': type(
      "'Day' | 'Half Year' | 'Month' | 'Quarter' | 'Week' | 'Year'",
    ).describe('The unit of period (days, weeks, months etc.) of the promotional length'),
    'Notes?': type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
        .describe('maxLength 2000 text'),
    )
      .array()
      .describe('Optional additional notes to supplement the Core product details'),
    'Segment?': type(
      type(
        "'ClientAccount' | 'Standard' | 'NonCommercialChaitiesClbSoc' | 'NonCommercialPublicAuthGovt' | 'Religious' | 'SectorSpecific' | 'Startup' | 'Switcher'",
      ).describe(
        'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\n\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to BCA products, they are segmented in relation to different markets that they wish to focus on. ',
      ),
    )
      .array()
      .describe(
        'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\n\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to BCA products, they are segmented in relation to different markets that they wish to focus on. ',
      ),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type OBBCAData1 = typeof OBBCAData1Schema.infer

export const OBBalanceType1CodeSchema = type(
  "'ClosingAvailable' | 'ClosingBooked' | 'ClosingCleared' | 'Expected' | 'ForwardAvailable' | 'Information' | 'InterimAvailable' | 'InterimBooked' | 'InterimCleared' | 'OpeningAvailable' | 'OpeningBooked' | 'OpeningCleared' | 'PreviouslyClosedBooked'",
).describe('Balance type, in a coded form.')

export type OBBalanceType1Code = typeof OBBalanceType1CodeSchema.infer

export const OBBankTransactionCodeStructure1Schema = type({
  Code: type('string').describe('Specifies the family within a domain.'),
  SubCode: type('string').describe('Specifies the sub-product family within a specific family.'),
}).describe(
  'Set of elements used to fully identify the type of underlying transaction resulting in an entry.',
)

export type OBBankTransactionCodeStructure1 = typeof OBBankTransactionCodeStructure1Schema.infer

export const OBBeneficiaryType1CodeSchema = type("'Trusted' | 'Ordinary'").describe(
  'Specifies the Beneficiary Type.',
)

export type OBBeneficiaryType1Code = typeof OBBeneficiaryType1CodeSchema.infer

export const OBCashAccount50Schema = type({
  Identification: Identification0Schema,
  'Name?': Name0Schema,
  SchemeName: OBExternalAccountIdentification4CodeSchema,
  'SecondaryIdentification?': SecondaryIdentificationSchema,
}).describe('Provides the details to identify the beneficiary account.')

export type OBCashAccount50 = typeof OBCashAccount50Schema.infer

export const PostCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
  .describe(
    'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail.',
  )

export type PostCode = typeof PostCodeSchema.infer

export const StreetNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
  .describe('Name of a street or thoroughfare.')

export type StreetName = typeof StreetNameSchema.infer

export const TownNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe('Name of a built-up area, with defined boundaries, and a local government.')

export type TownName = typeof TownNameSchema.infer

export const OBPostalAddress6Schema = type({
  'AddressLine?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
        .describe(
          'Information that locates and identifies a specific address, as defined by postal services, presented in free format text.',
        ),
    ).array(),
  ).and(type('0 <= unknown[] <= 7')),
  'AddressType?': OBAddressTypeCodeSchema,
  'BuildingNumber?': BuildingNumberSchema,
  'Country?': type('string')
    .and(/^[A-Z]{2,2}$/)
    .describe('Nation with its own government.'),
  'CountrySubDivision?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Identifies a subdivision of a country such as state, region, county.'),
  'Department?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe('Identification of a division of a large organisation or building.'),
  'PostCode?': PostCodeSchema,
  'StreetName?': StreetNameSchema,
  'SubDepartment?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe('Identification of a sub-division of a large organisation or building.'),
  'TownName?': TownNameSchema,
}).describe(
  'Information that locates and identifies a specific address, as defined by postal services.',
)

export type OBPostalAddress6 = typeof OBPostalAddress6Schema.infer

export const OBBranchAndFinancialInstitutionIdentification60Schema = type({
  'Identification?': Identification1Schema,
  'Name?': Name1Schema,
  'PostalAddress?': OBPostalAddress6Schema,
  'SchemeName?': OBExternalFinancialInstitutionIdentification4CodeSchema,
}).describe(
  'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
)

export type OBBranchAndFinancialInstitutionIdentification60 =
  typeof OBBranchAndFinancialInstitutionIdentification60Schema.infer

export const ReferenceSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe(
    "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
  )

export type Reference = typeof ReferenceSchema.infer

export const OBSupplementaryData1Schema = type({ '+': 'delete' }).describe(
  'Additional information that can not be captured in the structured fields and/or any other specific block.',
)

export type OBSupplementaryData1 = typeof OBSupplementaryData1Schema.infer

export const OBBeneficiary5Schema = type({
  'AccountId?': AccountIdSchema,
  'BeneficiaryId?': BeneficiaryIdSchema,
  'BeneficiaryType?': OBBeneficiaryType1CodeSchema,
  'CreditorAccount?': OBCashAccount50Schema,
  'CreditorAgent?': OBBranchAndFinancialInstitutionIdentification60Schema,
  'Reference?': ReferenceSchema,
  'SupplementaryData?': OBSupplementaryData1Schema,
  '+': 'reject',
})

export type OBBeneficiary5 = typeof OBBeneficiary5Schema.infer

export const OBBeneficiary5BasicSchema = type({
  'AccountId?': AccountIdSchema,
  'BeneficiaryId?': BeneficiaryIdSchema,
  'BeneficiaryType?': OBBeneficiaryType1CodeSchema,
  'Reference?': ReferenceSchema,
  'SupplementaryData?': OBSupplementaryData1Schema,
  '+': 'reject',
})

export type OBBeneficiary5Basic = typeof OBBeneficiary5BasicSchema.infer

export const OBBeneficiary5DetailSchema = type({
  'AccountId?': AccountIdSchema,
  'BeneficiaryId?': BeneficiaryIdSchema,
  'BeneficiaryType?': OBBeneficiaryType1CodeSchema,
  CreditorAccount: OBCashAccount50Schema,
  'CreditorAgent?': OBBranchAndFinancialInstitutionIdentification60Schema,
  'Reference?': ReferenceSchema,
  'SupplementaryData?': OBSupplementaryData1Schema,
  '+': 'reject',
})

export type OBBeneficiary5Detail = typeof OBBeneficiary5DetailSchema.infer

export const OBBranchAndFinancialInstitutionIdentification51Schema = type({
  Identification: Identification1Schema,
  SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema,
}).describe(
  'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
)

export type OBBranchAndFinancialInstitutionIdentification51 =
  typeof OBBranchAndFinancialInstitutionIdentification51Schema.infer

export const OBBranchAndFinancialInstitutionIdentification61Schema = type({
  'Identification?': Identification2Schema,
  'Name?': Name1Schema,
  'PostalAddress?': OBPostalAddress6Schema,
  'SchemeName?': OBExternalFinancialInstitutionIdentification4CodeSchema,
}).describe('Financial institution servicing an account for the creditor.')

export type OBBranchAndFinancialInstitutionIdentification61 =
  typeof OBBranchAndFinancialInstitutionIdentification61Schema.infer

export const OBBranchAndFinancialInstitutionIdentification62Schema = type({
  'Identification?': Identification2Schema,
  'Name?': Name1Schema,
  'PostalAddress?': OBPostalAddress6Schema,
  'SchemeName?': OBExternalFinancialInstitutionIdentification4CodeSchema,
}).describe('Financial institution servicing an account for the debtor.')

export type OBBranchAndFinancialInstitutionIdentification62 =
  typeof OBBranchAndFinancialInstitutionIdentification62Schema.infer

export const OBCashAccount51Schema = type({
  Identification: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Beneficiary account identification.'),
  'Name?': Name0Schema,
  SchemeName: OBExternalAccountIdentification4CodeSchema,
  'SecondaryIdentification?': SecondaryIdentificationSchema,
}).describe('Provides the details to identify the beneficiary account.')

export type OBCashAccount51 = typeof OBCashAccount51Schema.infer

export const OBCashAccount60Schema = type({
  'Identification?': Identification0Schema,
  'Name?': Name0Schema,
  'SchemeName?': OBExternalAccountIdentification4CodeSchema,
  'SecondaryIdentification?': SecondaryIdentificationSchema,
}).describe(
  'Unambiguous identification of the account of the creditor, in the case of a debit transaction.',
)

export type OBCashAccount60 = typeof OBCashAccount60Schema.infer

export const OBCashAccount61Schema = type({
  'Identification?': Identification0Schema,
  'Name?': Name0Schema,
  'SchemeName?': OBExternalAccountIdentification4CodeSchema,
  'SecondaryIdentification?': SecondaryIdentificationSchema,
}).describe(
  'Unambiguous identification of the account of the debtor, in the case of a crebit transaction.',
)

export type OBCashAccount61 = typeof OBCashAccount61Schema.infer

export const OBCreditDebitCode0Schema = type("'Credit' | 'Debit'").describe(
  'Indicates whether the amount is a credit or a debit. \nUsage: A zero amount is considered to be a credit amount.',
)

export type OBCreditDebitCode0 = typeof OBCreditDebitCode0Schema.infer

export const OBCreditDebitCode1Schema = type("'Credit' | 'Debit'").describe(
  'Indicates whether the transaction is a credit or a debit entry.',
)

export type OBCreditDebitCode1 = typeof OBCreditDebitCode1Schema.infer

export const OBCreditDebitCode2Schema = type("'Credit' | 'Debit'").describe(
  'Indicates whether the balance is a credit or a debit balance. \nUsage: A zero balance is considered to be a credit balance.',
)

export type OBCreditDebitCode2 = typeof OBCreditDebitCode2Schema.infer

export const OBCurrencyExchange5Schema = type({
  'ContractIdentification?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Unique identification to unambiguously identify the foreign exchange contract.'),
  ExchangeRate: type('number').describe(
    'Factor used to convert an amount from one currency into another. This reflects the price at which one currency was bought with another currency.\nUsage: ExchangeRate expresses the ratio between UnitCurrency and QuotedCurrency (ExchangeRate = UnitCurrency/QuotedCurrency).',
  ),
  'InstructedAmount?': type({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  }).describe(
    'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.',
  ),
  'QuotationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Date and time at which an exchange rate is quoted.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  ),
  SourceCurrency: type('string')
    .and(/^[A-Z]{3,3}$/)
    .describe('Currency from which an amount is to be converted in a currency conversion.'),
  'TargetCurrency?': type('string')
    .and(/^[A-Z]{3,3}$/)
    .describe('Currency into which an amount is to be converted in a currency conversion.'),
  'UnitCurrency?': type('string')
    .and(/^[A-Z]{3,3}$/)
    .describe(
      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
    ),
}).describe('Set of elements used to provide details on the currency exchange.')

export type OBCurrencyExchange5 = typeof OBCurrencyExchange5Schema.infer

export const OBEntryStatus1CodeSchema = type("'Booked' | 'Pending'").describe(
  'Status of a transaction entry on the books of the account servicer.',
)

export type OBEntryStatus1Code = typeof OBEntryStatus1CodeSchema.infer

export const OBError1Schema = type({
  ErrorCode: type('string').describe('Low level textual error code, e.g., UK.OBIE.Field.Missing'),
  Message: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      "A description of the error that occurred. e.g., 'A mandatory field isn't supplied' or 'RequestedExecutionDateTime must be in future'\nOBIE doesn't standardise this field",
    ),
  'Path?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
    ),
  'Url?': type('string').describe(
    'URL to help remediate the problem, or provide more information, or to API Reference, or help etc',
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type OBError1 = typeof OBError1Schema.infer

export const OBErrorResponse1Schema = type({
  Code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe('High level textual error code, to help categorize the errors.'),
  Errors: type(type(OBError1Schema).array()).and(type('unknown[] >= 1')),
  'Id?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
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

export const OBExternalAccountRole1CodeSchema = type('string').describe(
  'A party’s role with respect to the related account.',
)

export type OBExternalAccountRole1Code = typeof OBExternalAccountRole1CodeSchema.infer

export const OBExternalDirectDebitStatus1CodeSchema = type("'Active' | 'Inactive'").describe(
  'Specifies the status of the direct debit in code form.',
)

export type OBExternalDirectDebitStatus1Code = typeof OBExternalDirectDebitStatus1CodeSchema.infer

export const OBExternalLegalStructureType1CodeSchema = type('string').describe(
  'Legal standing of the party.',
)

export type OBExternalLegalStructureType1Code = typeof OBExternalLegalStructureType1CodeSchema.infer

export const OBExternalPartyType1CodeSchema = type("'Delegate' | 'Joint' | 'Sole'").describe(
  'Party type, in a coded form.',
)

export type OBExternalPartyType1Code = typeof OBExternalPartyType1CodeSchema.infer

export const OBExternalScheduleType1CodeSchema = type("'Arrival' | 'Execution'").describe(
  'Specifies the scheduled payment date type requested',
)

export type OBExternalScheduleType1Code = typeof OBExternalScheduleType1CodeSchema.infer

export const OBExternalStandingOrderStatus1CodeSchema = type("'Active' | 'Inactive'").describe(
  'Specifies the status of the standing order in code form.',
)

export type OBExternalStandingOrderStatus1Code =
  typeof OBExternalStandingOrderStatus1CodeSchema.infer

export const OBExternalStatementAmountType1CodeSchema = type('string').describe(
  'Amount type, in a coded form.',
)

export type OBExternalStatementAmountType1Code =
  typeof OBExternalStatementAmountType1CodeSchema.infer

export const OBExternalStatementBenefitType1CodeSchema = type('string').describe(
  'Benefit type, in a coded form.',
)

export type OBExternalStatementBenefitType1Code =
  typeof OBExternalStatementBenefitType1CodeSchema.infer

export const OBExternalStatementDateTimeType1CodeSchema = type('string').describe(
  'Date time type, in a coded form.',
)

export type OBExternalStatementDateTimeType1Code =
  typeof OBExternalStatementDateTimeType1CodeSchema.infer

export const OBExternalStatementFeeFrequency1CodeSchema = type('string').describe(
  'How frequently the fee is applied to the Account.',
)

export type OBExternalStatementFeeFrequency1Code =
  typeof OBExternalStatementFeeFrequency1CodeSchema.infer

export const OBExternalStatementFeeRateType1CodeSchema = type('string').describe(
  'Description that may be available for the statement fee rate type.',
)

export type OBExternalStatementFeeRateType1Code =
  typeof OBExternalStatementFeeRateType1CodeSchema.infer

export const OBExternalStatementFeeType1CodeSchema = type('string').describe(
  'Fee type, in a coded form.',
)

export type OBExternalStatementFeeType1Code = typeof OBExternalStatementFeeType1CodeSchema.infer

export const OBExternalStatementInterestFrequency1CodeSchema = type('string').describe(
  'Specifies the statement fee type requested',
)

export type OBExternalStatementInterestFrequency1Code =
  typeof OBExternalStatementInterestFrequency1CodeSchema.infer

export const OBExternalStatementInterestRateType1CodeSchema = type('string').describe(
  'Description that may be available for the statement Interest rate type.',
)

export type OBExternalStatementInterestRateType1Code =
  typeof OBExternalStatementInterestRateType1CodeSchema.infer

export const OBExternalStatementInterestType1CodeSchema = type('string').describe(
  'Interest amount type, in a coded form.',
)

export type OBExternalStatementInterestType1Code =
  typeof OBExternalStatementInterestType1CodeSchema.infer

export const OBExternalStatementRateType1CodeSchema = type('string').describe(
  'Statement rate type, in a coded form.',
)

export type OBExternalStatementRateType1Code = typeof OBExternalStatementRateType1CodeSchema.infer

export const OBExternalStatementType1CodeSchema = type(
  "'AccountClosure' | 'AccountOpening' | 'Annual' | 'Interim' | 'RegularPeriodic'",
).describe('Statement type, in a coded form.')

export type OBExternalStatementType1Code = typeof OBExternalStatementType1CodeSchema.infer

export const OBExternalStatementValueType1CodeSchema = type('string').describe(
  'Statement value type, in a coded form.',
)

export type OBExternalStatementValueType1Code = typeof OBExternalStatementValueType1CodeSchema.infer

export const OBMerchantDetails1Schema = type({
  'MerchantCategoryCode?': type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
    .describe(
      'Category code conform to ISO 18245, related to the type of services or goods the merchant provides for the transaction.',
    ),
  'MerchantName?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
    .describe('Name by which the merchant is known.'),
}).describe('Details of the merchant involved in the transaction.')

export type OBMerchantDetails1 = typeof OBMerchantDetails1Schema.infer

export const OBPCAData1Schema = type({
  'CreditInterest?': type({
    TierBandSet: type(
      type(
        type({
          'CalculationMethod?': type("'Compound' | 'SimpleInterest'").describe(
            'Methods of calculating interest',
          ),
          'Destination?': type("'PayAway' | 'SelfCredit'").describe(
            'Describes whether accrued interest is payable only to the PCA or to another bank account',
          ),
          'Notes?': type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
              )
              .describe('maxLength 2000 text'),
          )
            .array()
            .describe('Optional additional notes to supplement the Tier Band Set details'),
          TierBand: type(
            type(
              type({
                AER: type('string')
                  .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                  .describe(
                    'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \n\nRead more: Annual Equivalent Rate (AER) http://www.investopedia.com/terms/a/aer.asp#ixzz4gfR7IO1A',
                  ),
                ApplicationFrequency: type(
                  "'PerAcademicTerm' | 'Daily' | 'HalfYearly' | 'Monthly' | 'Other' | 'Quarterly' | 'PerStatementDate' | 'Weekly' | 'Yearly'",
                ).describe(
                  "How often is interest applied to the PCA for this tier/band i.e. how often the financial institution pays accumulated interest to the customer's PCA.",
                ),
                'BankInterestRate?': type('string')
                  .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                  .describe('Bank Interest for the PCA product'),
                'BankInterestRateType?': type(
                  "'LinkedBaseRate' | 'Gross' | 'Net' | 'Other'",
                ).describe(
                  'Interest rate types, other than AER, which financial institutions may use to describe the annual interest rate payable to the PCA.',
                ),
                'CalculationFrequency?': type(
                  "'PerAcademicTerm' | 'Daily' | 'HalfYearly' | 'Monthly' | 'Other' | 'Quarterly' | 'PerStatementDate' | 'Weekly' | 'Yearly'",
                ).describe('How often is credit interest calculated for the account.'),
                'DepositInterestAppliedCoverage?': type("'Tiered' | 'Whole'").describe(
                  'Amount on which Interest applied.',
                ),
                FixedVariableInterestRateType: type("'Fixed' | 'Variable'").describe(
                  'Type of interest rate, Fixed or Variable',
                ),
                'Identification?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
                  )
                  .describe('Unique and unambiguous identification of a  Tier Band for a PCA.'),
                'Notes?': type(
                  type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                    )
                    .describe('maxLength 2000 text'),
                )
                  .array()
                  .describe('Optional additional notes to supplement the Tier Band details'),
                'OtherApplicationFrequency?': type({
                  'Code?': type('string')
                    .and(/^\w{0,4}$/)
                    .narrow(
                      (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                    )
                    .describe(
                      'The four letter Mnemonic used within an XML file to identify a code',
                    ),
                  Description: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                    )
                    .describe('Description to describe the purpose of the code'),
                  Name: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                    )
                    .describe('Long name associated with the code'),
                  '+': 'reject',
                }).describe(
                  'Other application frequencies that are not available in the standard code list',
                ),
                'OtherBankInterestType?': type({
                  'Code?': type('string')
                    .and(/^\w{0,4}$/)
                    .narrow(
                      (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                    )
                    .describe(
                      'The four letter Mnemonic used within an XML file to identify a code',
                    ),
                  Description: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                    )
                    .describe('Description to describe the purpose of the code'),
                  Name: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                    )
                    .describe('Long name associated with the code'),
                  '+': 'reject',
                }).describe(
                  'Other interest rate types which are not available in the standard code list',
                ),
                'OtherCalculationFrequency?': type({
                  'Code?': type('string')
                    .and(/^\w{0,4}$/)
                    .narrow(
                      (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                    )
                    .describe(
                      'The four letter Mnemonic used within an XML file to identify a code',
                    ),
                  Description: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                    )
                    .describe('Description to describe the purpose of the code'),
                  Name: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                    )
                    .describe('Long name associated with the code'),
                  '+': 'reject',
                }).describe(
                  'Other calculation frequency which is not available in the standard code set.',
                ),
                'TierValueMaximum?': type('string')
                  .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                  .describe('Maximum deposit value for which the credit interest tier applies.'),
                TierValueMinimum: type('string')
                  .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                  .describe('Minimum deposit value for which the credit interest tier applies.'),
              }).describe('Tier Band Details'),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .describe('Tier Band Details'),
          TierBandMethod: type("'Tiered' | 'Whole'").describe(
            'The methodology of how credit interest is charged. It can be:-\n\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n\n3. Whole\nThe same interest rate is applied irrespective of the PCA balance',
          ),
        }).describe('The group of tiers or bands for which credit interest can be applied.'),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .describe('The group of tiers or bands for which credit interest can be applied.'),
    '+': 'reject',
  }).describe('Details about the interest that may be payable to the PCA account holders'),
  'OtherFeesCharges?': type({
    'FeeChargeCap?': type(
      type({
        'CappingPeriod?': type(
          "'AcademicTerm' | 'Day' | 'Half Year' | 'Month' | 'Quarter' | 'Week' | 'Year'",
        ).describe('Period e.g. day, week, month etc. for which the fee/charge is capped'),
        'FeeCapAmount?': type('string')
          .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
          .describe(
            'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
          ),
        'FeeCapOccurrence?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(
            'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
          ),
        FeeType: type(
          type(
            type(
              "'ServiceCAccountFee' | 'ServiceCAccountFeeMonthly' | 'ServiceCOther' | 'Other'",
            ).describe('Fee/charge type which is being capped'),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .describe('Fee/charge type which is being capped'),
        MinMaxType: type("'Minimum' | 'Maximum'").describe(
          'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
        ),
        'Notes?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
            )
            .describe('maxLength 2000 text'),
        )
          .array()
          .describe('Free text for adding  extra details for fee charge cap'),
        'OtherFeeType?': type(
          type({
            'Code?': type('string')
              .and(/^\w{0,4}$/)
              .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
              .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
              .describe('The four letter Mnemonic used within an XML file to identify a code'),
            Description: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
              )
              .describe('Description to describe the purpose of the code'),
            Name: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
              .describe('Long name associated with the code'),
          }).describe('Other fee type code which is not available in the standard code set'),
        )
          .array()
          .describe('Other fee type code which is not available in the standard code set'),
      }).describe('Details about any caps (maximum charges) that apply to a particular fee/charge'),
    )
      .array()
      .describe('Details about any caps (maximum charges) that apply to a particular fee/charge'),
    FeeChargeDetail: type(
      type(
        type({
          ApplicationFrequency: type
            .enumerated(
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
            )
            .describe('How frequently the fee/charge is applied to the account'),
          'CalculationFrequency?': type
            .enumerated(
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
            )
            .describe('How frequently the fee/charge is calculated'),
          'FeeAmount?': type('string')
            .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
            .describe(
              'Fee Amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
            ),
          'FeeApplicableRange?': type({
            'MaximumAmount?': type('string')
              .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
              .describe(
                'Maximum Amount on which fee is applicable (where it is expressed as an amount)',
              ),
            'MaximumRate?': type('string')
              .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
              .describe(
                'Maximum rate on which fee/charge is applicable(where it is expressed as an rate)',
              ),
            'MinimumAmount?': type('string')
              .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
              .describe(
                'Minimum Amount on which fee/charge is applicable (where it is expressed as an amount)',
              ),
            'MinimumRate?': type('string')
              .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
              .describe(
                'Minimum rate on which fee/charge is applicable(where it is expressed as an rate)',
              ),
            '+': 'reject',
          }).describe('Range or amounts or rates for which the fee/charge applies'),
          FeeCategory: type("'Other' | 'Servicing'").describe(
            'Categorisation of fees and charges into standard categories.',
          ),
          'FeeChargeCap?': type(
            type({
              'CappingPeriod?': type(
                "'AcademicTerm' | 'Day' | 'Half Year' | 'Month' | 'Quarter' | 'Week' | 'Year'",
              ).describe('Period e.g. day, week, month etc. for which the fee/charge is capped'),
              'FeeCapAmount?': type('string')
                .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                .describe(
                  'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                ),
              'FeeCapOccurrence?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(
                  'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                ),
              FeeType: type(
                type(
                  type(
                    "'ServiceCAccountFee' | 'ServiceCAccountFeeMonthly' | 'ServiceCOther' | 'Other'",
                  ).describe('Fee/charge type which is being capped'),
                ).array(),
              )
                .and(type('unknown[] >= 1'))
                .describe('Fee/charge type which is being capped'),
              MinMaxType: type("'Minimum' | 'Maximum'").describe(
                'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
              ),
              'Notes?': type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) =>
                      [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                  )
                  .describe('maxLength 2000 text'),
              )
                .array()
                .describe('Free text for adding  extra details for fee charge cap'),
              'OtherFeeType?': type(
                type({
                  'Code?': type('string')
                    .and(/^\w{0,4}$/)
                    .narrow(
                      (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                    )
                    .describe(
                      'The four letter Mnemonic used within an XML file to identify a code',
                    ),
                  Description: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                    )
                    .describe('Description to describe the purpose of the code'),
                  Name: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                    )
                    .describe('Long name associated with the code'),
                }).describe('Other fee type code which is not available in the standard code set'),
              )
                .array()
                .describe('Other fee type code which is not available in the standard code set'),
            }).describe(
              'Details about any caps (maximum charges) that apply to a particular fee/charge',
            ),
          )
            .array()
            .describe(
              'Details about any caps (maximum charges) that apply to a particular fee/charge',
            ),
          'FeeRate?': type('string')
            .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
            .describe(
              'Rate charged for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
            ),
          'FeeRateType?': type("'LinkedBaseRate' | 'Gross' | 'Net' | 'Other'").describe(
            'Rate type for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
          ),
          FeeType: type(
            "'ServiceCAccountFee' | 'ServiceCAccountFeeMonthly' | 'ServiceCOther' | 'Other'",
          ).describe('Fee/Charge Type'),
          'Notes?': type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
              )
              .describe('maxLength 2000 text'),
          )
            .array()
            .describe('Optional additional notes to supplement the fee/charge details.'),
          'OtherApplicationFrequency?': type({
            'Code?': type('string')
              .and(/^\w{0,4}$/)
              .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
              .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
              .describe('The four letter Mnemonic used within an XML file to identify a code'),
            Description: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
              )
              .describe('Description to describe the purpose of the code'),
            Name: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
              .describe('Long name associated with the code'),
            '+': 'reject',
          }).describe('Other application frequencies not covered in the standard code list'),
          'OtherCalculationFrequency?': type({
            'Code?': type('string')
              .and(/^\w{0,4}$/)
              .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
              .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
              .describe('The four letter Mnemonic used within an XML file to identify a code'),
            Description: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
              )
              .describe('Description to describe the purpose of the code'),
            Name: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
              .describe('Long name associated with the code'),
            '+': 'reject',
          }).describe('Other calculation frequency which is not available in standard code set.'),
          'OtherFeeCategoryType?': type({
            'Code?': type('string')
              .and(/^\w{0,4}$/)
              .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
              .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
              .describe('The four letter Mnemonic used within an XML file to identify a code'),
            Description: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
              )
              .describe('Description to describe the purpose of the code'),
            Name: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
              .describe('Long name associated with the code'),
            '+': 'reject',
          }),
          'OtherFeeRateType?': type({
            'Code?': type('string')
              .and(/^\w{0,4}$/)
              .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
              .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
              .describe('The four letter Mnemonic used within an XML file to identify a code'),
            Description: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
              )
              .describe('Description to describe the purpose of the code'),
            Name: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
              .describe('Long name associated with the code'),
            '+': 'reject',
          }).describe('Other fee rate type which is not available in the standard code set'),
          'OtherFeeType?': type({
            'Code?': type('string')
              .and(/^\w{0,4}$/)
              .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
              .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
              .describe('The four letter Mnemonic used within an XML file to identify a code'),
            Description: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
              )
              .describe('Description to describe the purpose of the code'),
            FeeCategory: type("'Other' | 'Servicing'").describe(
              'Categorisation of fees and charges into standard categories.',
            ),
            Name: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
              .describe('Long name associated with the code'),
            '+': 'reject',
          }).describe('Other Fee/charge type which is not available in the standard code set'),
        }).describe('Other fees/charges details'),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .describe('Other fees/charges details'),
    '+': 'reject',
  }).describe(
    'Contains details of fees and charges which are not associated with either borrowing or features/benefits',
  ),
  'Overdraft?': type({
    'Notes?': type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
        .describe('maxLength 2000 text'),
    )
      .array()
      .describe('Associated Notes about the overdraft rates'),
    OverdraftTierBandSet: type(
      type(
        type({
          'AuthorisedIndicator?': type('boolean').describe(
            'Indicates if the Overdraft is authorised (Y) or unauthorised (N)',
          ),
          'BufferAmount?': type('string')
            .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
            .describe(
              'When a customer exceeds their credit limit, a financial institution will not charge the customer unauthorised overdraft charges if they do not exceed by more than the buffer amount. Note: Authorised overdraft charges may still apply.',
            ),
          'Identification?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
            .describe(
              'Unique and unambiguous identification of a  Tier Band for a overdraft product.',
            ),
          'Notes?': type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
              )
              .describe('maxLength 2000 text'),
          )
            .array()
            .describe(
              'Optional additional notes to supplement the overdraft Tier Band Set details',
            ),
          'OverdraftFeesCharges?': type(
            type({
              'OverdraftFeeChargeCap?': type(
                type({
                  'CappingPeriod?': type(
                    "'AcademicTerm' | 'Day' | 'Half Year' | 'Month' | 'Quarter' | 'Week' | 'Year'",
                  ).describe(
                    'Period e.g. day, week, month etc. for which the fee/charge is capped',
                  ),
                  'FeeCapAmount?': type('string')
                    .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                    .describe('Cap amount charged for a fee/charge'),
                  'FeeCapOccurrence?': type('number')
                    .atLeast(-3.4028234663852886e38)
                    .atMost(3.4028234663852886e38)
                    .describe(
                      'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                    ),
                  FeeType: type(
                    type(
                      type(
                        "'ArrangedOverdraft' | 'EmergencyBorrowing' | 'BorrowingItem' | 'OverdraftRenewal' | 'AnnualReview' | 'OverdraftSetup' | 'Surcharge' | 'TempOverdraft' | 'UnauthorisedBorrowing' | 'UnauthorisedPaidTrans' | 'Other' | 'UnauthorisedUnpaidTrans'",
                      ).describe('Overdraft fee type'),
                    ).array(),
                  )
                    .and(type('unknown[] >= 1'))
                    .describe('Fee/charge type which is being capped'),
                  MinMaxType: type("'Minimum' | 'Maximum'").describe(
                    'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                  ),
                  'Notes?': type(
                    type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                      )
                      .describe('maxLength 2000 text'),
                  )
                    .array()
                    .describe('Notes related to Overdraft fee charge cap'),
                  'OtherFeeType?': type(
                    type({
                      'Code?': type('string')
                        .and(/^\w{0,4}$/)
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                        )
                        .describe(
                          'The four letter Mnemonic used within an XML file to identify a code',
                        ),
                      Description: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                        )
                        .describe('Description to describe the purpose of the code'),
                      Name: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                        )
                        .describe('Long name associated with the code'),
                    }).describe(
                      'Other fee type code which is not available in the standard code set',
                    ),
                  )
                    .array()
                    .describe(
                      'Other fee type code which is not available in the standard code set',
                    ),
                  'OverdraftControlIndicator?': type('boolean').describe(
                    'Specifies for the overdraft control feature/benefit',
                  ),
                }).describe(
                  'Details about any caps (maximum charges) that apply to a particular fee/charge',
                ),
              )
                .array()
                .describe(
                  'Details about any caps (maximum charges) that apply to a particular fee/charge',
                ),
              OverdraftFeeChargeDetail: type(
                type(
                  type({
                    ApplicationFrequency: type
                      .enumerated(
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
                      )
                      .describe(
                        'Frequency at which the overdraft charge is applied to the account',
                      ),
                    'CalculationFrequency?': type
                      .enumerated(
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
                      )
                      .describe(
                        'How often is the overdraft fee/charge calculated for the account.',
                      ),
                    'FeeAmount?': type('string')
                      .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                      .describe(
                        'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                      ),
                    'FeeRate?': type('string')
                      .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                      .describe(
                        'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                      ),
                    'FeeRateType?': type("'LinkedBaseRate' | 'Gross' | 'Net' | 'Other'").describe(
                      'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                    ),
                    FeeType: type(
                      "'ArrangedOverdraft' | 'EmergencyBorrowing' | 'BorrowingItem' | 'OverdraftRenewal' | 'AnnualReview' | 'OverdraftSetup' | 'Surcharge' | 'TempOverdraft' | 'UnauthorisedBorrowing' | 'UnauthorisedPaidTrans' | 'Other' | 'UnauthorisedUnpaidTrans'",
                    ).describe('Overdraft fee type'),
                    'IncrementalBorrowingAmount?': type('string')
                      .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                      .describe(
                        'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                      ),
                    'Notes?': type(
                      type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                        )
                        .describe('maxLength 2000 text'),
                    )
                      .array()
                      .describe(
                        'Free text for capturing any other info related to Overdraft Fees Charge Details',
                      ),
                    'OtherApplicationFrequency?': type({
                      'Code?': type('string')
                        .and(/^\w{0,4}$/)
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                        )
                        .describe(
                          'The four letter Mnemonic used within an XML file to identify a code',
                        ),
                      Description: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                        )
                        .describe('Description to describe the purpose of the code'),
                      Name: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                        )
                        .describe('Long name associated with the code'),
                      '+': 'reject',
                    }).describe(
                      'Other application frequencies that are not available in the standard code list',
                    ),
                    'OtherCalculationFrequency?': type({
                      'Code?': type('string')
                        .and(/^\w{0,4}$/)
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                        )
                        .describe(
                          'The four letter Mnemonic used within an XML file to identify a code',
                        ),
                      Description: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                        )
                        .describe('Description to describe the purpose of the code'),
                      Name: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                        )
                        .describe('Long name associated with the code'),
                      '+': 'reject',
                    }).describe(
                      'Other calculation frequency which is not available in the standard code set.',
                    ),
                    'OtherFeeRateType?': type({
                      'Code?': type('string')
                        .and(/^\w{0,4}$/)
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                        )
                        .describe(
                          'The four letter Mnemonic used within an XML file to identify a code',
                        ),
                      Description: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                        )
                        .describe('Description to describe the purpose of the code'),
                      Name: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                        )
                        .describe('Long name associated with the code'),
                      '+': 'reject',
                    }).describe(
                      'Other fee rate type code which is not available in the standard code set',
                    ),
                    'OtherFeeType?': type({
                      'Code?': type('string')
                        .and(/^\w{0,4}$/)
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                        )
                        .describe(
                          'The four letter Mnemonic used within an XML file to identify a code',
                        ),
                      Description: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                        )
                        .describe('Description to describe the purpose of the code'),
                      Name: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                        )
                        .describe('Long name associated with the code'),
                      '+': 'reject',
                    }).describe('Other Fee type which is not available in the standard code set'),
                    'OverdraftControlIndicator?': type('boolean').describe(
                      'Specifies for the overdraft control feature/benefit',
                    ),
                    'OverdraftFeeChargeCap?': type({
                      'CappingPeriod?': type(
                        "'AcademicTerm' | 'Day' | 'Half Year' | 'Month' | 'Quarter' | 'Week' | 'Year'",
                      ).describe(
                        'Period e.g. day, week, month etc. for which the fee/charge is capped',
                      ),
                      'FeeCapAmount?': type('string')
                        .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                        .describe('Cap amount charged for a fee/charge'),
                      'FeeCapOccurrence?': type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38)
                        .describe(
                          'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                        ),
                      FeeType: type(
                        type(
                          type(
                            "'ArrangedOverdraft' | 'EmergencyBorrowing' | 'BorrowingItem' | 'OverdraftRenewal' | 'AnnualReview' | 'OverdraftSetup' | 'Surcharge' | 'TempOverdraft' | 'UnauthorisedBorrowing' | 'UnauthorisedPaidTrans' | 'Other' | 'UnauthorisedUnpaidTrans'",
                          ).describe('Overdraft fee type'),
                        ).array(),
                      )
                        .and(type('unknown[] >= 1'))
                        .describe('Fee/charge type which is being capped'),
                      MinMaxType: type("'Minimum' | 'Maximum'").describe(
                        'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                      ),
                      'Notes?': type(
                        type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                          )
                          .describe('maxLength 2000 text'),
                      )
                        .array()
                        .describe('Notes related to Overdraft fee charge cap'),
                      'OtherFeeType?': type(
                        type({
                          'Code?': type('string')
                            .and(/^\w{0,4}$/)
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                            )
                            .describe(
                              'The four letter Mnemonic used within an XML file to identify a code',
                            ),
                          Description: type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                            )
                            .describe('Description to describe the purpose of the code'),
                          Name: type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                            )
                            .describe('Long name associated with the code'),
                        }).describe(
                          'Other fee type code which is not available in the standard code set',
                        ),
                      )
                        .array()
                        .describe(
                          'Other fee type code which is not available in the standard code set',
                        ),
                      'OverdraftControlIndicator?': type('boolean').describe(
                        'Specifies for the overdraft control feature/benefit',
                      ),
                      '+': 'reject',
                    }).describe(
                      'Details about any caps (maximum charges) that apply to a particular fee/charge',
                    ),
                  }).describe('Details about the fees/charges'),
                ).array(),
              )
                .and(type('unknown[] >= 1'))
                .describe('Details about the fees/charges'),
            }).describe('Overdraft fees and charges details'),
          )
            .array()
            .describe('Overdraft fees and charges details'),
          OverdraftTierBand: type(
            type(
              type({
                'BankGuaranteedIndicator?': type('boolean').describe(
                  'Indicates that a bank provides the overdraft limit up to TierValueMIn to all customers automatically',
                ),
                'EAR?': type('string')
                  .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                  .describe(
                    'EAR means Effective Annual Rate and/or Equivalent Annual Rate (frequently\nused interchangeably), being the actual annual interest rate of an Overdraft.',
                  ),
                'Identification?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
                  )
                  .describe(
                    'Unique and unambiguous identification of a  Tier Band for a overdraft.',
                  ),
                'Notes?': type(
                  type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                    )
                    .describe('maxLength 2000 text'),
                )
                  .array()
                  .describe('Optional additional notes to supplement the Tier/band details'),
                'OverdraftFeesCharges?': type(
                  type({
                    'OverdraftFeeChargeCap?': type(
                      type({
                        'CappingPeriod?': type(
                          "'AcademicTerm' | 'Day' | 'Half Year' | 'Month' | 'Quarter' | 'Week' | 'Year'",
                        ).describe(
                          'Period e.g. day, week, month etc. for which the fee/charge is capped',
                        ),
                        'FeeCapAmount?': type('string')
                          .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .describe('Cap amount charged for a fee/charge'),
                        'FeeCapOccurrence?': type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe(
                            'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                          ),
                        FeeType: type(
                          type(
                            type(
                              "'ArrangedOverdraft' | 'EmergencyBorrowing' | 'BorrowingItem' | 'OverdraftRenewal' | 'AnnualReview' | 'OverdraftSetup' | 'Surcharge' | 'TempOverdraft' | 'UnauthorisedBorrowing' | 'UnauthorisedPaidTrans' | 'Other' | 'UnauthorisedUnpaidTrans'",
                            ).describe('Overdraft fee type'),
                          ).array(),
                        )
                          .and(type('unknown[] >= 1'))
                          .describe('Fee/charge type which is being capped'),
                        MinMaxType: type("'Minimum' | 'Maximum'").describe(
                          'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                        ),
                        'Notes?': type(
                          type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                            )
                            .describe('maxLength 2000 text'),
                        )
                          .array()
                          .describe('Notes related to Overdraft fee charge cap'),
                        'OtherFeeType?': type(
                          type({
                            'Code?': type('string')
                              .and(/^\w{0,4}$/)
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                              )
                              .describe(
                                'The four letter Mnemonic used within an XML file to identify a code',
                              ),
                            Description: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                              )
                              .describe('Description to describe the purpose of the code'),
                            Name: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                              )
                              .describe('Long name associated with the code'),
                          }).describe(
                            'Other fee type code which is not available in the standard code set',
                          ),
                        )
                          .array()
                          .describe(
                            'Other fee type code which is not available in the standard code set',
                          ),
                        'OverdraftControlIndicator?': type('boolean').describe(
                          'Specifies for the overdraft control feature/benefit',
                        ),
                      }).describe(
                        'Details about any caps (maximum charges) that apply to a particular fee/charge',
                      ),
                    )
                      .array()
                      .describe(
                        'Details about any caps (maximum charges) that apply to a particular fee/charge',
                      ),
                    OverdraftFeeChargeDetail: type(
                      type(
                        type({
                          ApplicationFrequency: type
                            .enumerated(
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
                            )
                            .describe(
                              'Frequency at which the overdraft charge is applied to the account',
                            ),
                          'CalculationFrequency?': type
                            .enumerated(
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
                            )
                            .describe(
                              'How often is the overdraft fee/charge calculated for the account.',
                            ),
                          'FeeAmount?': type('string')
                            .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                            .describe(
                              'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                            ),
                          'FeeRate?': type('string')
                            .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                            .describe(
                              'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                            ),
                          'FeeRateType?': type(
                            "'LinkedBaseRate' | 'Gross' | 'Net' | 'Other'",
                          ).describe(
                            'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                          ),
                          FeeType: type(
                            "'ArrangedOverdraft' | 'EmergencyBorrowing' | 'BorrowingItem' | 'OverdraftRenewal' | 'AnnualReview' | 'OverdraftSetup' | 'Surcharge' | 'TempOverdraft' | 'UnauthorisedBorrowing' | 'UnauthorisedPaidTrans' | 'Other' | 'UnauthorisedUnpaidTrans'",
                          ).describe('Overdraft fee type'),
                          'IncrementalBorrowingAmount?': type('string')
                            .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                            .describe(
                              'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                            ),
                          'Notes?': type(
                            type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                              )
                              .describe('maxLength 2000 text'),
                          )
                            .array()
                            .describe(
                              'Free text for capturing any other info related to Overdraft Fees Charge Details',
                            ),
                          'OtherApplicationFrequency?': type({
                            'Code?': type('string')
                              .and(/^\w{0,4}$/)
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                              )
                              .describe(
                                'The four letter Mnemonic used within an XML file to identify a code',
                              ),
                            Description: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                              )
                              .describe('Description to describe the purpose of the code'),
                            Name: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                              )
                              .describe('Long name associated with the code'),
                            '+': 'reject',
                          }).describe(
                            'Other application frequencies that are not available in the standard code list',
                          ),
                          'OtherCalculationFrequency?': type({
                            'Code?': type('string')
                              .and(/^\w{0,4}$/)
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                              )
                              .describe(
                                'The four letter Mnemonic used within an XML file to identify a code',
                              ),
                            Description: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                              )
                              .describe('Description to describe the purpose of the code'),
                            Name: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                              )
                              .describe('Long name associated with the code'),
                            '+': 'reject',
                          }).describe(
                            'Other calculation frequency which is not available in the standard code set.',
                          ),
                          'OtherFeeRateType?': type({
                            'Code?': type('string')
                              .and(/^\w{0,4}$/)
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                              )
                              .describe(
                                'The four letter Mnemonic used within an XML file to identify a code',
                              ),
                            Description: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                              )
                              .describe('Description to describe the purpose of the code'),
                            Name: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                              )
                              .describe('Long name associated with the code'),
                            '+': 'reject',
                          }).describe(
                            'Other fee rate type code which is not available in the standard code set',
                          ),
                          'OtherFeeType?': type({
                            'Code?': type('string')
                              .and(/^\w{0,4}$/)
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                              )
                              .describe(
                                'The four letter Mnemonic used within an XML file to identify a code',
                              ),
                            Description: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                              )
                              .describe('Description to describe the purpose of the code'),
                            Name: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                              )
                              .describe('Long name associated with the code'),
                            '+': 'reject',
                          }).describe(
                            'Other Fee type which is not available in the standard code set',
                          ),
                          'OverdraftControlIndicator?': type('boolean').describe(
                            'Specifies for the overdraft control feature/benefit',
                          ),
                          'OverdraftFeeChargeCap?': type({
                            'CappingPeriod?': type(
                              "'AcademicTerm' | 'Day' | 'Half Year' | 'Month' | 'Quarter' | 'Week' | 'Year'",
                            ).describe(
                              'Period e.g. day, week, month etc. for which the fee/charge is capped',
                            ),
                            'FeeCapAmount?': type('string')
                              .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                              .describe('Cap amount charged for a fee/charge'),
                            'FeeCapOccurrence?': type('number')
                              .atLeast(-3.4028234663852886e38)
                              .atMost(3.4028234663852886e38)
                              .describe(
                                'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                              ),
                            FeeType: type(
                              type(
                                type(
                                  "'ArrangedOverdraft' | 'EmergencyBorrowing' | 'BorrowingItem' | 'OverdraftRenewal' | 'AnnualReview' | 'OverdraftSetup' | 'Surcharge' | 'TempOverdraft' | 'UnauthorisedBorrowing' | 'UnauthorisedPaidTrans' | 'Other' | 'UnauthorisedUnpaidTrans'",
                                ).describe('Overdraft fee type'),
                              ).array(),
                            )
                              .and(type('unknown[] >= 1'))
                              .describe('Fee/charge type which is being capped'),
                            MinMaxType: type("'Minimum' | 'Maximum'").describe(
                              'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                            ),
                            'Notes?': type(
                              type('string')
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                )
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length <= 2000 ||
                                    ctx.mustBe('at most 2000 characters'),
                                )
                                .describe('maxLength 2000 text'),
                            )
                              .array()
                              .describe('Notes related to Overdraft fee charge cap'),
                            'OtherFeeType?': type(
                              type({
                                'Code?': type('string')
                                  .and(/^\w{0,4}$/)
                                  .narrow(
                                    (data, ctx) =>
                                      [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                                  )
                                  .narrow(
                                    (data, ctx) =>
                                      [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                                  )
                                  .describe(
                                    'The four letter Mnemonic used within an XML file to identify a code',
                                  ),
                                Description: type('string')
                                  .narrow(
                                    (data, ctx) =>
                                      [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                  )
                                  .narrow(
                                    (data, ctx) =>
                                      [...data].length <= 350 ||
                                      ctx.mustBe('at most 350 characters'),
                                  )
                                  .describe('Description to describe the purpose of the code'),
                                Name: type('string')
                                  .narrow(
                                    (data, ctx) =>
                                      [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                  )
                                  .narrow(
                                    (data, ctx) =>
                                      [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
                                  )
                                  .describe('Long name associated with the code'),
                              }).describe(
                                'Other fee type code which is not available in the standard code set',
                              ),
                            )
                              .array()
                              .describe(
                                'Other fee type code which is not available in the standard code set',
                              ),
                            'OverdraftControlIndicator?': type('boolean').describe(
                              'Specifies for the overdraft control feature/benefit',
                            ),
                            '+': 'reject',
                          }).describe(
                            'Details about any caps (maximum charges) that apply to a particular fee/charge',
                          ),
                        }).describe('Details about the fees/charges'),
                      ).array(),
                    )
                      .and(type('unknown[] >= 1'))
                      .describe('Details about the fees/charges'),
                  }).describe('Overdraft fees and charges'),
                )
                  .array()
                  .describe('Overdraft fees and charges'),
                'OverdraftInterestChargingCoverage?': type("'Tiered' | 'Whole'").describe(
                  'Interest charged on whole amount or tiered/banded',
                ),
                'RepresentativeAPR?': type('string')
                  .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                  .describe(
                    'An annual percentage rate (APR) is the annual rate charged for borrowing or earned through an investment. APR is expressed as a percentage that represents the actual yearly cost of funds over the term of a loan. This includes any fees or additional costs associated with the transaction but does not take compounding into account.',
                  ),
                'TierValueMax?': type('string')
                  .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                  .describe('Maximum value of Overdraft Tier/Band'),
                TierValueMin: type('string')
                  .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                  .describe('Minimum value of Overdraft Tier/Band'),
              }).describe('Provides overdraft details for a specific tier or band'),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .describe('Provides overdraft details for a specific tier or band'),
          'OverdraftType?': type("'Committed' | 'OnDemand' | 'Other'").describe(
            "An overdraft can either be 'committed' which means that the facility cannot be withdrawn without reasonable notification before it's agreed end date, or 'on demand' which means that the financial institution can demand repayment at any point in time.",
          ),
          TierBandMethod: type("'Tiered' | 'Whole' | 'Banded'").describe(
            "The methodology of how overdraft is charged. It can be:\n'Whole'  Where the same charge/rate is applied to the entirety of the overdraft balance (where charges are applicable). \n'Tiered' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount tiers defined by the lending financial organisation\n'Banded' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount bands defined by a government organisation.",
          ),
        }).describe('Tier band set details'),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .describe('Tier band set details'),
    '+': 'reject',
  }).describe('Details about Overdraft rates, fees & charges'),
  'ProductDetails?': type({
    'MonthlyMaximumCharge?': type('string')
      .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
      .describe(
        'The maximum relevant charges that could accrue as defined fully in Part 7 of the CMA order',
      ),
    'Notes?': type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
        .describe('maxLength 2000 text'),
    )
      .array()
      .describe('Optional additional notes to supplement the Core product details'),
    'Segment?': type(
      type(
        "'Basic' | 'BenefitAndReward' | 'CreditInterest' | 'Cashback' | 'General' | 'Graduate' | 'Other' | 'Overdraft' | 'Packaged' | 'Premium' | 'Reward' | 'Student' | 'YoungAdult' | 'Youth'",
      ).describe(
        'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\n\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to PCA products, they are segmented in relation to different markets that they wish to focus on. ',
      ),
    )
      .array()
      .describe(
        'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\n\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to PCA products, they are segmented in relation to different markets that they wish to focus on. ',
      ),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type OBPCAData1 = typeof OBPCAData1Schema.infer

export const PhoneNumber1Schema = type('string')
  .and(/\+[0-9]{1,3}-[0-9()+\-]{1,30}/)
  .describe(
    'Collection of information that identifies a mobile phone number, as defined by telecom services.',
  )

export type PhoneNumber1 = typeof PhoneNumber1Schema.infer

export const PartyIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
  .describe(
    'A unique and immutable identifier used to identify the customer resource. This identifier has no meaning to the account owner.',
  )

export type PartyId = typeof PartyIdSchema.infer

export const PartyNumberSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe('Number assigned by an agent to identify its customer.')

export type PartyNumber = typeof PartyNumberSchema.infer

export const PhoneNumber0Schema = type('string')
  .and(/\+[0-9]{1,3}-[0-9()+\-]{1,30}/)
  .describe(
    'Collection of information that identifies a phone number, as defined by telecom services.',
  )

export type PhoneNumber0 = typeof PhoneNumber0Schema.infer

export const OBPartyRelationships1Schema = type({
  'Account?': type({
    Id: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
      .describe(
        'Unique identification as assigned by the ASPSP to uniquely identify the related resource.',
      ),
    Related: type('string.url').describe('Absolute URI to the related resource.'),
  }).describe('Relationship to the Account resource.'),
}).describe("The Party's relationships with other resources.")

export type OBPartyRelationships1 = typeof OBPartyRelationships1Schema.infer

export const OBParty2Schema = type({
  'AccountRole?': OBExternalAccountRole1CodeSchema,
  'Address?': type(
    type({
      'AddressLine?': type(
        type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
            .describe(
              'Information that locates and identifies a specific address, as defined by postal services, that is presented in free format text.',
            ),
        ).array(),
      ).and(type('0 <= unknown[] <= 5')),
      'AddressType?': OBAddressTypeCodeSchema,
      'BuildingNumber?': BuildingNumberSchema,
      Country: CountryCodeSchema,
      'CountrySubDivision?': CountrySubDivisionSchema,
      'PostCode?': PostCodeSchema,
      'StreetName?': StreetNameSchema,
      'TownName?': TownNameSchema,
    }).describe('Postal address of a party.'),
  ).array(),
  'BeneficialOwnership?': 'boolean',
  'EmailAddress?': EmailAddressSchema,
  'FullLegalName?': FullLegalNameSchema,
  'LegalStructure?': OBExternalLegalStructureType1CodeSchema,
  'Mobile?': PhoneNumber1Schema,
  'Name?': Name3Schema,
  PartyId: PartyIdSchema,
  'PartyNumber?': PartyNumberSchema,
  'PartyType?': OBExternalPartyType1CodeSchema,
  'Phone?': PhoneNumber0Schema,
  'Relationships?': OBPartyRelationships1Schema,
  '+': 'reject',
})

export type OBParty2 = typeof OBParty2Schema.infer

export const OBRate10Schema = type('number').describe(
  'Rate charged for Statement Fee (where it is charged in terms of a rate rather than an amount)',
)

export type OBRate10 = typeof OBRate10Schema.infer

export const OBRate11Schema = type('number').describe(
  'field representing a percentage (e.g. 0.05 represents 5% and 0.9525 represents 95.25%). Note the number of decimal places may vary.',
)

export type OBRate11 = typeof OBRate11Schema.infer

export const OBReadAccount6Schema = type({
  Data: type({ 'Account?': type(OBAccount6Schema).array() }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
})

export type OBReadAccount6 = typeof OBReadAccount6Schema.infer

export const OBReadBalance1Schema = type({
  Data: type({
    Balance: type(
      type(
        type({
          AccountId: AccountIdSchema,
          Amount: type({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCode1Schema,
          }).describe('Amount of money of the cash balance.'),
          CreditDebitIndicator: OBCreditDebitCode2Schema,
          'CreditLine?': type(
            type({
              'Amount?': type({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCode1Schema,
              }).describe('Amount of money of the credit line.'),
              Included: type('boolean').describe(
                'Indicates whether or not the credit line is included in the balance of the account.\nUsage: If not present, credit line is not included in the balance amount of the account.',
              ),
              'Type?': type(
                "'Available' | 'Credit' | 'Emergency' | 'Pre-Agreed' | 'Temporary'",
              ).describe('Limit type, in a coded form.'),
            }).describe('Set of elements used to provide details on the credit line.'),
          ).array(),
          DateTime: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'Indicates the date (and time) of the balance.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          ),
          Type: OBBalanceType1CodeSchema,
        }).describe('Set of elements used to define the balance details.'),
      ).array(),
    ).and(type('unknown[] >= 1')),
  }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
})

export type OBReadBalance1 = typeof OBReadBalance1Schema.infer

export const OBReadBeneficiary5Schema = type({
  Data: type({ 'Beneficiary?': type(OBBeneficiary5Schema).array() }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
})

export type OBReadBeneficiary5 = typeof OBReadBeneficiary5Schema.infer

export const OBRisk2Schema = type({ '+': 'reject' }).describe(
  'The Risk section is sent by the initiating party to the ASPSP. It is used to specify additional details for risk scoring for Account Info.',
)

export type OBRisk2 = typeof OBRisk2Schema.infer

export const OBReadConsent1Schema = type({
  Data: type({
    'ExpirationDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Specified date and time the permissions will expire.\nIf this is not populated, the permissions will be open ended.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    Permissions: type(
      type(
        type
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
          ),
      ).array(),
    ).and(type('unknown[] >= 1')),
    'TransactionFromDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Specified start date and time for the transaction query period.\nIf this is not populated, the start date will be open ended, and data will be returned from the earliest available transaction.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'TransactionToDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Specified end date and time for the transaction query period.\nIf this is not populated, the end date will be open ended, and data will be returned to the latest available transaction.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
  }),
  Risk: OBRisk2Schema,
  '+': 'reject',
})

export type OBReadConsent1 = typeof OBReadConsent1Schema.infer

export const OBReadConsentResponse1Schema = type({
  Data: type({
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'Unique identification as assigned to identify the account access consent resource.',
      ),
    CreationDateTime: CreationDateTimeSchema,
    'ExpirationDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Specified date and time the permissions will expire.\nIf this is not populated, the permissions will be open ended.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    Permissions: type(
      type(
        type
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
          ),
      ).array(),
    ).and(type('unknown[] >= 1')),
    Status: type("'Authorised' | 'AwaitingAuthorisation' | 'Rejected' | 'Revoked'").describe(
      'Specifies the status of consent resource in code form.',
    ),
    StatusUpdateDateTime: StatusUpdateDateTimeSchema,
    'TransactionFromDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Specified start date and time for the transaction query period.\nIf this is not populated, the start date will be open ended, and data will be returned from the earliest available transaction.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'TransactionToDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Specified end date and time for the transaction query period.\nIf this is not populated, the end date will be open ended, and data will be returned to the latest available transaction.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
  }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  Risk: OBRisk2Schema,
  '+': 'reject',
})

export type OBReadConsentResponse1 = typeof OBReadConsentResponse1Schema.infer

export const StartDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'Date and time at which the statement period starts.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
)

export type StartDateTime = typeof StartDateTimeSchema.infer

export const StatementIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
  .describe(
    'Unique identifier for the statement resource within an servicing institution. This identifier is both unique and immutable.',
  )

export type StatementId = typeof StatementIdSchema.infer

export const RateSchema = type('string')
  .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
  .describe('Rate associated with the statement rate type.')

export type Rate = typeof RateSchema.infer

export const StatementReferenceSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe(
    'Unique reference for the statement. This reference may be optionally populated if available.',
  )

export type StatementReference = typeof StatementReferenceSchema.infer

export const ValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
  .describe('Value associated with the statement value type.')

export type Value = typeof ValueSchema.infer

export const OBStatement2Schema = type({
  AccountId: AccountIdSchema,
  CreationDateTime: CreationDateTimeSchema,
  EndDateTime: EndDateTimeSchema,
  StartDateTime: StartDateTimeSchema,
  'StatementAmount?': type(
    type({
      Amount: OBActiveOrHistoricCurrencyAndAmount8Schema,
      CreditDebitIndicator: OBCreditDebitCode0Schema,
      Type: OBExternalStatementAmountType1CodeSchema,
    }).describe(
      'Set of elements used to provide details of a generic amount for the statement resource.',
    ),
  ).array(),
  'StatementBenefit?': type(
    type({
      Amount: OBActiveOrHistoricCurrencyAndAmount5Schema,
      Type: OBExternalStatementBenefitType1CodeSchema,
    }).describe(
      'Set of elements used to provide details of a benefit or reward amount for the statement resource.',
    ),
  ).array(),
  'StatementDateTime?': type(
    type({ DateTime: DateTimeSchema, Type: OBExternalStatementDateTimeType1CodeSchema }).describe(
      'Set of elements used to provide details of a generic date time for the statement resource.',
    ),
  ).array(),
  'StatementDescription?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
      .describe('Other descriptions that may be available for the statement resource.'),
  ).array(),
  'StatementFee?': type(
    type({
      Amount: OBActiveOrHistoricCurrencyAndAmount6Schema,
      CreditDebitIndicator: OBCreditDebitCode0Schema,
      'Description?': Description1Schema,
      'Frequency?': OBExternalStatementFeeFrequency1CodeSchema,
      'Rate?': OBRate10Schema,
      'RateType?': OBExternalStatementFeeRateType1CodeSchema,
      Type: OBExternalStatementFeeType1CodeSchema,
    }).describe('Set of elements used to provide details of a fee for the statement resource.'),
  ).array(),
  'StatementId?': StatementIdSchema,
  'StatementInterest?': type(
    type({
      Amount: OBActiveOrHistoricCurrencyAndAmount7Schema,
      CreditDebitIndicator: OBCreditDebitCode0Schema,
      'Description?': Description2Schema,
      'Frequency?': OBExternalStatementInterestFrequency1CodeSchema,
      'Rate?': OBRate11Schema,
      'RateType?': OBExternalStatementInterestRateType1CodeSchema,
      Type: OBExternalStatementInterestType1CodeSchema,
    }).describe(
      'Set of elements used to provide details of a generic interest amount related to the statement resource.',
    ),
  ).array(),
  'StatementRate?': type(
    type({ Rate: RateSchema, Type: OBExternalStatementRateType1CodeSchema }).describe(
      'Set of elements used to provide details of a generic rate related to the statement resource.',
    ),
  ).array(),
  'StatementReference?': StatementReferenceSchema,
  'StatementValue?': type(
    type({ Type: OBExternalStatementValueType1CodeSchema, Value: ValueSchema }).describe(
      'Set of elements used to provide details of a generic number value related to the statement resource.',
    ),
  ).array(),
  Type: OBExternalStatementType1CodeSchema,
  '+': 'reject',
}).describe('Provides further details on a statement resource.')

export type OBStatement2 = typeof OBStatement2Schema.infer

export const OBReadDataStatement2Schema = type({
  'Statement?': type(OBStatement2Schema).array(),
  '+': 'reject',
})

export type OBReadDataStatement2 = typeof OBReadDataStatement2Schema.infer

export const OBTransactionCashBalanceSchema = type({
  Amount: type({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  }).describe(
    'Amount of money of the cash balance after a transaction entry is applied to the account..',
  ),
  CreditDebitIndicator: OBCreditDebitCode2Schema,
  Type: OBBalanceType1CodeSchema,
  '+': 'reject',
}).describe(
  'Set of elements used to define the balance as a numerical representation of the net increases and decreases in an account after a transaction entry is applied to the account.',
)

export type OBTransactionCashBalance = typeof OBTransactionCashBalanceSchema.infer

export const OBTransactionCardInstrument1Schema = type({
  'AuthorisationType?': type("'ConsumerDevice' | 'Contactless' | 'None' | 'PIN'").describe(
    'The card authorisation type.',
  ),
  CardSchemeName: type(
    "'AmericanExpress' | 'Diners' | 'Discover' | 'MasterCard' | 'VISA'",
  ).describe('Name of the card scheme.'),
  'Identification?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'))
    .describe(
      'Identification assigned by an institution to identify the card instrument used in the transaction. This identification is known by the account owner, and may be masked.',
    ),
  'Name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe('Name of the cardholder using the card instrument.'),
  '+': 'reject',
}).describe('Set of elements to describe the card instrument used in the transaction.')

export type OBTransactionCardInstrument1 = typeof OBTransactionCardInstrument1Schema.infer

export const ProprietaryBankTransactionCodeStructure1Schema = type({
  Code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Proprietary bank transaction code to identify the underlying transaction.'),
  'Issuer?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Identification of the issuer of the proprietary bank transaction code.'),
  '+': 'reject',
}).describe('Set of elements to fully identify a proprietary bank transaction code.')

export type ProprietaryBankTransactionCodeStructure1 =
  typeof ProprietaryBankTransactionCodeStructure1Schema.infer

export const TransactionIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 210 || ctx.mustBe('at most 210 characters'))
  .describe(
    'Unique identifier for the transaction within an servicing institution. This identifier is both unique and immutable.',
  )

export type TransactionId = typeof TransactionIdSchema.infer

export const TransactionInformationSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .describe(
    'Further details of the transaction. \nThis is the transaction narrative, which is unstructured text.',
  )

export type TransactionInformation = typeof TransactionInformationSchema.infer

export const OBTransactionMutability1CodeSchema = type("'Mutable' | 'Immutable'").describe(
  'Specifies the Mutability of the Transaction record.',
)

export type OBTransactionMutability1Code = typeof OBTransactionMutability1CodeSchema.infer

export const TransactionReferenceSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 210 || ctx.mustBe('at most 210 characters'))
  .describe(
    'Unique reference for the transaction. This reference is optionally populated, and may as an example be the FPID in the Faster Payments context.',
  )

export type TransactionReference = typeof TransactionReferenceSchema.infer

export const ValueDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'Date and time at which assets become available to the account owner in case of a credit entry, or cease to be available to the account owner in case of a debit transaction entry.\nUsage: If transaction entry status is pending and value date is present, then the value date refers to an expected/requested value date.\nFor transaction entries subject to availability/float and for which availability information is provided, the value date must not be used. In this case the availability component identifies the number of availability days.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
)

export type ValueDateTime = typeof ValueDateTimeSchema.infer

export const OBTransaction6Schema = type({
  AccountId: AccountIdSchema,
  'AddressLine?': AddressLineSchema,
  Amount: OBActiveOrHistoricCurrencyAndAmount9Schema,
  'Balance?': OBTransactionCashBalanceSchema,
  'BankTransactionCode?': OBBankTransactionCodeStructure1Schema,
  BookingDateTime: BookingDateTimeSchema,
  'CardInstrument?': OBTransactionCardInstrument1Schema,
  'ChargeAmount?': OBActiveOrHistoricCurrencyAndAmount10Schema,
  CreditDebitIndicator: OBCreditDebitCode1Schema,
  'CreditorAccount?': OBCashAccount60Schema,
  'CreditorAgent?': OBBranchAndFinancialInstitutionIdentification61Schema,
  'CurrencyExchange?': OBCurrencyExchange5Schema,
  'DebtorAccount?': OBCashAccount61Schema,
  'DebtorAgent?': OBBranchAndFinancialInstitutionIdentification62Schema,
  'MerchantDetails?': OBMerchantDetails1Schema,
  'ProprietaryBankTransactionCode?': ProprietaryBankTransactionCodeStructure1Schema,
  'StatementReference?': type(StatementReferenceSchema).array(),
  Status: OBEntryStatus1CodeSchema,
  'SupplementaryData?': OBSupplementaryData1Schema,
  'TransactionId?': TransactionIdSchema,
  'TransactionInformation?': TransactionInformationSchema,
  'TransactionMutability?': OBTransactionMutability1CodeSchema,
  'TransactionReference?': TransactionReferenceSchema,
  'ValueDateTime?': ValueDateTimeSchema,
  '+': 'reject',
}).describe('Provides further details on an entry in the report.')

export type OBTransaction6 = typeof OBTransaction6Schema.infer

export const OBReadDataTransaction6Schema = type({
  'Transaction?': type(OBTransaction6Schema).array(),
  '+': 'reject',
})

export type OBReadDataTransaction6 = typeof OBReadDataTransaction6Schema.infer

export const PreviousPaymentDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'Date of most recent direct debit collection.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
)

export type PreviousPaymentDateTime = typeof PreviousPaymentDateTimeSchema.infer

export const OBReadDirectDebit2Schema = type({
  Data: type({
    'DirectDebit?': type(
      type({
        AccountId: AccountIdSchema,
        'DirectDebitId?': DirectDebitIdSchema,
        'DirectDebitStatusCode?': OBExternalDirectDebitStatus1CodeSchema,
        'Frequency?': type('string').describe(
          'Regularity with which direct debit instructions are to be created and processed.',
        ),
        MandateIdentification: MandateIdentificationSchema,
        Name: Name2Schema,
        'PreviousPaymentAmount?': OBActiveOrHistoricCurrencyAndAmount0Schema,
        'PreviousPaymentDateTime?': PreviousPaymentDateTimeSchema,
      }).describe('Account to or from which a cash entry is made.'),
    ).array(),
  }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
})

export type OBReadDirectDebit2 = typeof OBReadDirectDebit2Schema.infer

export const OBReadOffer1Schema = type({
  Data: type({
    'Offer?': type(
      type({
        AccountId: AccountIdSchema,
        'Amount?': type({
          Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
          Currency: ActiveOrHistoricCurrencyCode1Schema,
        }).describe('Amount of money associated with the offer type.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('Further details of the offer.'),
        'EndDateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time at which the offer ends.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
        'Fee?': type({
          Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
          Currency: ActiveOrHistoricCurrencyCode1Schema,
        }).describe('Fee associated with the offer type.'),
        'OfferId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
          .describe(
            'A unique and immutable identifier used to identify the offer resource. This identifier has no meaning to the account owner.',
          ),
        'OfferType?': type(
          "'BalanceTransfer' | 'LimitIncrease' | 'MoneyTransfer' | 'Other' | 'PromotionalRate'",
        ).describe('Offer type, in a coded form.'),
        'Rate?': type('string')
          .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
          .describe('Rate associated with the offer type.'),
        'StartDateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time at which the offer starts.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
        'Term?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('Further details of the term of the offer.'),
        'URL?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('URL (Uniform Resource Locator) where documentation on the offer can be found'),
        'Value?': type('number.integer').describe('Value associated with the offer type.'),
      }),
    ).array(),
  }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
})

export type OBReadOffer1 = typeof OBReadOffer1Schema.infer

export const OBReadParty2Schema = type({
  Data: type({ 'Party?': OBParty2Schema }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
})

export type OBReadParty2 = typeof OBReadParty2Schema.infer

export const OBReadParty3Schema = type({
  Data: type({ 'Party?': type(OBParty2Schema).array() }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
})

export type OBReadParty3 = typeof OBReadParty3Schema.infer

export const OBInterestCalculationMethod1CodeSchema = type("'ITCO' | 'ITOT' | 'ITSI'").describe(
  'Methods of calculating interest',
)

export type OBInterestCalculationMethod1Code = typeof OBInterestCalculationMethod1CodeSchema.infer

export const OBCodeMnemonicSchema = type('string')
  .and(/^\\w{0,4}$/)
  .describe('The four letter Mnemonic used within an XML file to identify a code')

export type OBCodeMnemonic = typeof OBCodeMnemonicSchema.infer

export const OBOtherCodeType10Schema = type({
  'Code?': OBCodeMnemonicSchema,
  Description: Description3Schema,
  Name: Name4Schema,
  '+': 'reject',
})

export type OBOtherCodeType10 = typeof OBOtherCodeType10Schema.infer

export const OBInterestFixedVariableType1CodeSchema = type("'INFI' | 'INVA'").describe(
  'Type of interest rate, Fixed or Variable',
)

export type OBInterestFixedVariableType1Code = typeof OBInterestFixedVariableType1CodeSchema.infer

export const OBOtherCodeType11Schema = type({
  'Code?': OBCodeMnemonicSchema,
  Description: Description3Schema,
  Name: Name4Schema,
  '+': 'reject',
}).describe('Other application frequencies that are not available in the standard code list')

export type OBOtherCodeType11 = typeof OBOtherCodeType11Schema.infer

export const OBOtherCodeType12Schema = type({
  'Code?': OBCodeMnemonicSchema,
  Description: Description3Schema,
  Name: Name4Schema,
  '+': 'reject',
}).describe('Other calculation frequency which is not available in the standard code set.')

export type OBOtherCodeType12 = typeof OBOtherCodeType12Schema.infer

export const OBFeeFrequency1Code4Schema = type
  .enumerated(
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
  )
  .describe('Period e.g. day, week, month etc. for which the fee/charge is capped')

export type OBFeeFrequency1Code4 = typeof OBFeeFrequency1Code4Schema.infer

export const OBAmount14Schema = type('string')
  .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
  .describe(
    'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
  )

export type OBAmount14 = typeof OBAmount14Schema.infer

export const OBMinMaxType1CodeSchema = type("'FMMN' | 'FMMX'").describe('Min Max type')

export type OBMinMaxType1Code = typeof OBMinMaxType1CodeSchema.infer

export const OBFeeFrequency1Code2Schema = type
  .enumerated(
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
  )
  .describe('How frequently the fee/charge is applied to the account')

export type OBFeeFrequency1Code2 = typeof OBFeeFrequency1Code2Schema.infer

export const OBFeeFrequency1Code3Schema = type
  .enumerated(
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
  )
  .describe('How frequently the fee/charge is calculated')

export type OBFeeFrequency1Code3 = typeof OBFeeFrequency1Code3Schema.infer

export const OBAmount13Schema = type('string')
  .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
  .describe(
    'Fee Amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
  )

export type OBAmount13 = typeof OBAmount13Schema.infer

export const OBRate112Schema = type('string')
  .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
  .describe(
    'Rate charged for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
  )

export type OBRate112 = typeof OBRate112Schema.infer

export const OBInterestRateType1Code1Schema = type(
  "'INBB' | 'INFR' | 'INGR' | 'INLR' | 'INNE' | 'INOT'",
).describe(
  'Rate type for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
)

export type OBInterestRateType1Code1 = typeof OBInterestRateType1Code1Schema.infer

export const OBFeeType1CodeSchema = type(
  "'FEPF' | 'FTOT' | 'FYAF' | 'FYAM' | 'FYAQ' | 'FYCP' | 'FYDB' | 'FYMI' | 'FYXX'",
).describe('Fee/Charge Type')

export type OBFeeType1Code = typeof OBFeeType1CodeSchema.infer

export const OBOtherCodeType16Schema = type({
  'Code?': OBCodeMnemonicSchema,
  Description: Description3Schema,
  Name: Name4Schema,
  '+': 'reject',
}).describe('Other application frequencies not covered in the standard code list')

export type OBOtherCodeType16 = typeof OBOtherCodeType16Schema.infer

export const OBOtherCodeType17Schema = type({
  'Code?': OBCodeMnemonicSchema,
  Description: Description3Schema,
  Name: Name4Schema,
  '+': 'reject',
}).describe('Other calculation frequency which is not available in standard code set.')

export type OBOtherCodeType17 = typeof OBOtherCodeType17Schema.infer

export const OBOtherCodeType15Schema = type({
  'Code?': OBCodeMnemonicSchema,
  Description: Description3Schema,
  Name: Name4Schema,
  '+': 'reject',
}).describe('Other fee rate type which is not in the standard rate type list')

export type OBOtherCodeType15 = typeof OBOtherCodeType15Schema.infer

export const OBFeeCategory1CodeSchema = type("'FCOT' | 'FCRE' | 'FCSV'").describe(
  'Categorisation of fees and charges into standard categories.',
)

export type OBFeeCategory1Code = typeof OBFeeCategory1CodeSchema.infer

export const OBOtherFeeChargeDetailTypeSchema = type({
  'Code?': OBCodeMnemonicSchema,
  Description: Description3Schema,
  FeeCategory: OBFeeCategory1CodeSchema,
  Name: Name4Schema,
  '+': 'reject',
}).describe('Other Fee/charge type which is not available in the standard code set')

export type OBOtherFeeChargeDetailType = typeof OBOtherFeeChargeDetailTypeSchema.infer

export const OBPeriod1CodeSchema = type(
  "'PACT' | 'PDAY' | 'PHYR' | 'PMTH' | 'PQTR' | 'PWEK' | 'PYER'",
).describe('Period e.g. day, week, month etc. for which the fee/charge is capped')

export type OBPeriod1Code = typeof OBPeriod1CodeSchema.infer

export const OBOtherCodeType18Schema = type({
  'Code?': OBCodeMnemonicSchema,
  Description: Description3Schema,
  Name: Name4Schema,
  '+': 'reject',
}).describe('Other fee rate type which is not available in the standard code set')

export type OBOtherCodeType18 = typeof OBOtherCodeType18Schema.infer

export const OBAmount10Schema = type('string')
  .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
  .describe('Cap amount charged for a fee/charge')

export type OBAmount10 = typeof OBAmount10Schema.infer

export const OBFeeFrequency1Code0Schema = type
  .enumerated(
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
  )
  .describe('Frequency at which the overdraft charge is applied to the account')

export type OBFeeFrequency1Code0 = typeof OBFeeFrequency1Code0Schema.infer

export const OBFeeFrequency1Code1Schema = type
  .enumerated(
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
  )
  .describe('How often is the overdraft fee/charge calculated for the account.')

export type OBFeeFrequency1Code1 = typeof OBFeeFrequency1Code1Schema.infer

export const OBAmount12Schema = type('string')
  .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
  .describe(
    'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
  )

export type OBAmount12 = typeof OBAmount12Schema.infer

export const OBRate102Schema = type('string')
  .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
  .describe(
    'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
  )

export type OBRate102 = typeof OBRate102Schema.infer

export const OBInterestRateType1Code0Schema = type(
  "'INBB' | 'INFR' | 'INGR' | 'INLR' | 'INNE' | 'INOT'",
).describe(
  'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
)

export type OBInterestRateType1Code0 = typeof OBInterestRateType1Code0Schema.infer

export const OBOverdraftFeeType1CodeSchema = type(
  "'FBAO' | 'FBAR' | 'FBEB' | 'FBIT' | 'FBOR' | 'FBOS' | 'FBSC' | 'FBTO' | 'FBUB' | 'FBUT' | 'FTOT' | 'FTUT'",
).describe('Overdraft fee type')

export type OBOverdraftFeeType1Code = typeof OBOverdraftFeeType1CodeSchema.infer

export const OBAmount11Schema = type('string')
  .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
  .describe('Every additional tranche of an overdraft balance to which an overdraft fee is applied')

export type OBAmount11 = typeof OBAmount11Schema.infer

export const OBOtherCodeType14Schema = type({
  'Code?': OBCodeMnemonicSchema,
  Description: Description3Schema,
  Name: Name4Schema,
  '+': 'reject',
}).describe('Other fee rate type code which is not available in the standard code set')

export type OBOtherCodeType14 = typeof OBOtherCodeType14Schema.infer

export const OBOtherCodeType13Schema = type({
  'Code?': OBCodeMnemonicSchema,
  Description: Description3Schema,
  Name: Name4Schema,
  '+': 'reject',
}).describe('Other Fee type which is not available in the standard code set')

export type OBOtherCodeType13 = typeof OBOtherCodeType13Schema.infer

export const OBReadProduct2Schema = type({
  Data: type({
    'Product?': type(
      type({
        AccountId: AccountIdSchema,
        'BCA?': OBBCAData1Schema,
        'MarketingStateId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
          .describe('Unique and unambiguous identification of a  Product Marketing State.'),
        'OtherProductType?': type({
          'CreditInterest?': type({
            TierBandSet: type(
              type(
                type({
                  'CalculationMethod?': OBInterestCalculationMethod1CodeSchema,
                  Destination: type("'INOT' | 'INPA' | 'INSC'").describe(
                    'Describes whether accrued interest is payable only to the BCA or to another bank account',
                  ),
                  'Notes?': type(
                    type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                      )
                      .describe(
                        'Optional additional notes to supplement the Tier Band Set details',
                      ),
                  ).array(),
                  'OtherCalculationMethod?': OBOtherCodeType10Schema,
                  'OtherDestination?': OBOtherCodeType10Schema,
                  TierBand: type(
                    type(
                      type({
                        AER: type('string')
                          .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                          .describe(
                            'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \nRead more: Annual Equivalent Rate (AER) http://www.investopedia.com/terms/a/aer.asp#ixzz4gfR7IO1A',
                          ),
                        ApplicationFrequency: type(
                          "'FQAT' | 'FQDY' | 'FQHY' | 'FQMY' | 'FQOT' | 'FQQY' | 'FQSD' | 'FQWY' | 'FQYY'",
                        ).describe(
                          "How often is interest applied to the Product for this tier/band i.e. how often the financial institution pays accumulated interest to the customer's account.",
                        ),
                        'BankInterestRate?': type('string')
                          .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                          .describe('Bank Interest for the product'),
                        'BankInterestRateType?': type(
                          "'INBB' | 'INFR' | 'INGR' | 'INLR' | 'INNE' | 'INOT'",
                        ).describe(
                          "Interest rate types, other than AER, which financial institutions may use to describe the annual interest rate payable to the account holder's account.",
                        ),
                        'CalculationFrequency?': type(
                          "'FQAT' | 'FQDY' | 'FQHY' | 'FQMY' | 'FQOT' | 'FQQY' | 'FQSD' | 'FQWY' | 'FQYY'",
                        ).describe('How often is credit interest calculated for the account.'),
                        'DepositInterestAppliedCoverage?': type(
                          "'INBA' | 'INTI' | 'INWH'",
                        ).describe('Amount on which Interest applied.'),
                        FixedVariableInterestRateType: OBInterestFixedVariableType1CodeSchema,
                        'Identification?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
                          )
                          .describe(
                            'Unique and unambiguous identification of a  Tier Band for the Product.',
                          ),
                        'Notes?': type(
                          type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                            )
                            .describe(
                              'Optional additional notes to supplement the Tier Band details',
                            ),
                        ).array(),
                        'OtherApplicationFrequency?': OBOtherCodeType11Schema,
                        'OtherBankInterestType?': type({
                          'Code?': OBCodeMnemonicSchema,
                          Description: Description3Schema,
                          Name: Name4Schema,
                        }).describe(
                          'Other interest rate types which are not available in the standard code list',
                        ),
                        'OtherCalculationFrequency?': OBOtherCodeType12Schema,
                        'TierValueMaximum?': type('string')
                          .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .describe(
                            'Maximum deposit value for which the credit interest tier applies.',
                          ),
                        TierValueMinimum: type('string')
                          .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .describe(
                            'Minimum deposit value for which the credit interest tier applies.',
                          ),
                      }).describe('Tier Band Details'),
                    ).array(),
                  ).and(type('unknown[] >= 1')),
                  TierBandMethod: type("'INBA' | 'INTI' | 'INWH'").describe(
                    "The methodology of how credit interest is paid/applied. It can be:-\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n3. Whole\nThe same interest rate is applied irrespective of the product holder's account balance",
                  ),
                }).describe(
                  'The group of tiers or bands for which credit interest can be applied.',
                ),
              ).array(),
            ).and(type('unknown[] >= 1')),
          }).describe('Details about the interest that may be payable to the Account holders'),
          Description: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
            .describe('Description of the Product associated with the account'),
          'LoanInterest?': type({
            LoanInterestTierBandSet: type(
              type(
                type({
                  CalculationMethod: OBInterestCalculationMethod1CodeSchema,
                  'Identification?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
                    )
                    .describe(
                      'Loan interest tierbandset identification. Used by  loan providers for internal use purpose.',
                    ),
                  'LoanInterestFeesCharges?': type(
                    type({
                      'LoanInterestFeeChargeCap?': type(
                        type({
                          'CappingPeriod?': OBFeeFrequency1Code4Schema,
                          'FeeCapAmount?': OBAmount14Schema,
                          'FeeCapOccurrence?': Number1Schema,
                          FeeType: type(
                            type(
                              type(
                                "'FEPF' | 'FTOT' | 'FYAF' | 'FYAM' | 'FYAQ' | 'FYCP' | 'FYDB' | 'FYMI' | 'FYXX'",
                              ).describe('Fee/charge type which is being capped'),
                            ).array(),
                          ).and(type('unknown[] >= 1')),
                          MinMaxType: OBMinMaxType1CodeSchema,
                          'Notes?': type(
                            type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                              )
                              .describe('Free text for adding  extra details for fee charge cap'),
                          ).array(),
                          'OtherFeeType?': type(
                            type({
                              'Code?': OBCodeMnemonicSchema,
                              Description: Description3Schema,
                              Name: Name4Schema,
                            }).describe(
                              'Other fee type code which is not available in the standard code set',
                            ),
                          ).array(),
                        }).describe(
                          'Details about any caps (minimum/maximum charges) that apply to a particular fee/charge',
                        ),
                      ).array(),
                      LoanInterestFeeChargeDetail: type(
                        type(
                          type({
                            ApplicationFrequency: OBFeeFrequency1Code2Schema,
                            CalculationFrequency: OBFeeFrequency1Code3Schema,
                            'FeeAmount?': OBAmount13Schema,
                            'FeeRate?': OBRate112Schema,
                            'FeeRateType?': OBInterestRateType1Code1Schema,
                            FeeType: OBFeeType1CodeSchema,
                            'NegotiableIndicator?': type('boolean').describe(
                              'Fee/charge which is usually negotiable rather than a fixed amount',
                            ),
                            'Notes?': type(
                              type('string')
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                )
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length <= 2000 ||
                                    ctx.mustBe('at most 2000 characters'),
                                )
                                .describe(
                                  'Optional additional notes to supplement the fee/charge details.',
                                ),
                            ).array(),
                            'OtherApplicationFrequency?': OBOtherCodeType16Schema,
                            'OtherCalculationFrequency?': OBOtherCodeType17Schema,
                            'OtherFeeRateType?': OBOtherCodeType15Schema,
                            'OtherFeeType?': OBOtherFeeChargeDetailTypeSchema,
                          }).describe('Other fees/charges details'),
                        ).array(),
                      ).and(type('unknown[] >= 1')),
                    }).describe(
                      'Contains details of fees and charges which are not associated with either LoanRepayment or features/benefits',
                    ),
                  ).array(),
                  LoanInterestTierBand: type(
                    type(
                      type({
                        FixedVariableInterestRateType: OBInterestFixedVariableType1CodeSchema,
                        'Identification?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
                          )
                          .describe(
                            'Unique and unambiguous identification of a  Tier Band for a SME Loan.',
                          ),
                        'LoanInterestFeesCharges?': type(
                          type({
                            'LoanInterestFeeChargeCap?': type(
                              type({
                                'CappingPeriod?': OBFeeFrequency1Code4Schema,
                                'FeeCapAmount?': OBAmount14Schema,
                                'FeeCapOccurrence?': Number1Schema,
                                FeeType: type(
                                  type(
                                    type(
                                      "'FEPF' | 'FTOT' | 'FYAF' | 'FYAM' | 'FYAQ' | 'FYCP' | 'FYDB' | 'FYMI' | 'FYXX'",
                                    ).describe('Fee/charge type which is being capped'),
                                  ).array(),
                                ).and(type('unknown[] >= 1')),
                                MinMaxType: OBMinMaxType1CodeSchema,
                                'Notes?': type(
                                  type('string')
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                    )
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length <= 2000 ||
                                        ctx.mustBe('at most 2000 characters'),
                                    )
                                    .describe(
                                      'Free text for adding  extra details for fee charge cap',
                                    ),
                                ).array(),
                                'OtherFeeType?': type(
                                  type({
                                    'Code?': OBCodeMnemonicSchema,
                                    Description: Description3Schema,
                                    Name: Name4Schema,
                                  }).describe(
                                    'Other fee type code which is not available in the standard code set',
                                  ),
                                ).array(),
                              }).describe(
                                'Details about any caps (minimum/maximum charges) that apply to a particular fee/charge',
                              ),
                            ).array(),
                            LoanInterestFeeChargeDetail: type(
                              type(
                                type({
                                  ApplicationFrequency: OBFeeFrequency1Code2Schema,
                                  CalculationFrequency: OBFeeFrequency1Code3Schema,
                                  'FeeAmount?': OBAmount13Schema,
                                  'FeeRate?': OBRate112Schema,
                                  'FeeRateType?': OBInterestRateType1Code1Schema,
                                  FeeType: OBFeeType1CodeSchema,
                                  'NegotiableIndicator?': type('boolean').describe(
                                    'Fee/charge which is usually negotiable rather than a fixed amount',
                                  ),
                                  'Notes?': type(
                                    type('string')
                                      .narrow(
                                        (data, ctx) =>
                                          [...data].length >= 1 ||
                                          ctx.mustBe('at least 1 character'),
                                      )
                                      .narrow(
                                        (data, ctx) =>
                                          [...data].length <= 2000 ||
                                          ctx.mustBe('at most 2000 characters'),
                                      )
                                      .describe(
                                        'Optional additional notes to supplement the fee/charge details.',
                                      ),
                                  ).array(),
                                  'OtherApplicationFrequency?': OBOtherCodeType16Schema,
                                  'OtherCalculationFrequency?': OBOtherCodeType17Schema,
                                  'OtherFeeRateType?': OBOtherCodeType15Schema,
                                  'OtherFeeType?': OBOtherFeeChargeDetailTypeSchema,
                                }).describe('Other fees/charges details'),
                              ).array(),
                            ).and(type('unknown[] >= 1')),
                          }).describe(
                            'Contains details of fees and charges which are not associated with either LoanRepayment or features/benefits',
                          ),
                        ).array(),
                        'LoanProviderInterestRate?': type('string')
                          .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                          .describe('Loan provider Interest for the SME Loan product'),
                        'LoanProviderInterestRateType?': type(
                          "'INBB' | 'INFR' | 'INGR' | 'INLR' | 'INNE' | 'INOT'",
                        ).describe(
                          'Interest rate types, other than APR, which financial institutions may use to describe the annual interest rate payable for the SME Loan.',
                        ),
                        'MaxTermPeriod?': type(
                          "'PACT' | 'PDAY' | 'PHYR' | 'PMTH' | 'PQTR' | 'PWEK' | 'PYER'",
                        ).describe(
                          'The unit of period (days, weeks, months etc.) of the Maximum Term',
                        ),
                        MinTermPeriod: type(
                          "'PACT' | 'PDAY' | 'PHYR' | 'PMTH' | 'PQTR' | 'PWEK' | 'PYER'",
                        ).describe(
                          'The unit of period (days, weeks, months etc.) of the Minimum Term',
                        ),
                        'Notes?': type(
                          type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                            )
                            .describe(
                              'Optional additional notes to supplement the Tier Band details',
                            ),
                        ).array(),
                        'OtherLoanProviderInterestRateType?': type({
                          'Code?': OBCodeMnemonicSchema,
                          Description: Description3Schema,
                          Name: Name4Schema,
                        }).describe(
                          'Other loan interest rate types which are not available in the standard code list',
                        ),
                        RepAPR: type('string')
                          .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                          .describe(
                            'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \nFor SME Loan, this APR is the representative APR which includes any account fees.',
                          ),
                        'TierValueMaxTerm?': type('number.integer').describe(
                          'Maximum loan term for which the loan interest tier applies.',
                        ),
                        'TierValueMaximum?': type('string')
                          .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .describe('Maximum loan value for which the loan interest tier applies.'),
                        TierValueMinTerm: type('number.integer').describe(
                          'Minimum loan term for which the loan interest tier applies.',
                        ),
                        TierValueMinimum: type('string')
                          .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .describe('Minimum loan value for which the loan interest tier applies.'),
                      }).describe('Tier Band Details'),
                    ).array(),
                  ).and(type('unknown[] >= 1')),
                  'Notes?': type(
                    type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                      )
                      .describe(
                        'Optional additional notes to supplement the Tier Band Set details',
                      ),
                  ).array(),
                  'OtherCalculationMethod?': OBOtherCodeType10Schema,
                  TierBandMethod: type("'INBA' | 'INTI' | 'INWH'").describe(
                    'The methodology of how credit interest is charged. It can be:-\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n3. Whole\nThe same interest rate is applied irrespective of the SME Loan balance',
                  ),
                }).describe('The group of tiers or bands for which debit interest can be applied.'),
              ).array(),
            ).and(type('unknown[] >= 1')),
            'Notes?': type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                )
                .describe('Optional additional notes to supplement the LoanInterest'),
            ).array(),
          }).describe('Details about the interest that may be payable to the SME Loan holders'),
          Name: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
            .describe('Long name associated with the product'),
          'OtherFeesCharges?': type(
            type({
              'FeeChargeCap?': type(
                type({
                  'CappingPeriod?': OBPeriod1CodeSchema,
                  'FeeCapAmount?': OBAmount14Schema,
                  'FeeCapOccurrence?': Number1Schema,
                  FeeType: type(
                    type(
                      type(
                        "'FEPF' | 'FTOT' | 'FYAF' | 'FYAM' | 'FYAQ' | 'FYCP' | 'FYDB' | 'FYMI' | 'FYXX'",
                      ).describe('Fee/charge type which is being capped'),
                    ).array(),
                  ).and(type('unknown[] >= 1')),
                  MinMaxType: OBMinMaxType1CodeSchema,
                  'Notes?': type(
                    type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                      )
                      .describe('Free text for adding  extra details for fee charge cap'),
                  ).array(),
                  'OtherFeeType?': type(
                    type({
                      'Code?': OBCodeMnemonicSchema,
                      Description: Description3Schema,
                      Name: Name4Schema,
                    }).describe(
                      'Other fee type code which is not available in the standard code set',
                    ),
                  ).array(),
                }).describe(
                  'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                ),
              ).array(),
              FeeChargeDetail: type(
                type(
                  type({
                    ApplicationFrequency: OBFeeFrequency1Code2Schema,
                    'CalculationFrequency?': OBFeeFrequency1Code3Schema,
                    'FeeAmount?': OBAmount13Schema,
                    'FeeApplicableRange?': type({
                      'MaximumAmount?': type('string')
                        .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                        .describe(
                          'Maximum Amount on which fee is applicable (where it is expressed as an amount)',
                        ),
                      'MaximumRate?': type('string')
                        .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                        .describe(
                          'Maximum rate on which fee/charge is applicable(where it is expressed as an rate)',
                        ),
                      'MinimumAmount?': type('string')
                        .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                        .describe(
                          'Minimum Amount on which fee/charge is applicable (where it is expressed as an amount)',
                        ),
                      'MinimumRate?': type('string')
                        .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                        .describe(
                          'Minimum rate on which fee/charge is applicable(where it is expressed as an rate)',
                        ),
                    }).describe('Range or amounts or rates for which the fee/charge applies'),
                    FeeCategory: OBFeeCategory1CodeSchema,
                    'FeeChargeCap?': type(
                      type({
                        'CappingPeriod?': OBPeriod1CodeSchema,
                        'FeeCapAmount?': OBAmount14Schema,
                        'FeeCapOccurrence?': Number1Schema,
                        FeeType: type(
                          type(
                            type(
                              "'FEPF' | 'FTOT' | 'FYAF' | 'FYAM' | 'FYAQ' | 'FYCP' | 'FYDB' | 'FYMI' | 'FYXX'",
                            ).describe('Fee/charge type which is being capped'),
                          ).array(),
                        ).and(type('unknown[] >= 1')),
                        MinMaxType: OBMinMaxType1CodeSchema,
                        'Notes?': type(
                          type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                            )
                            .describe('Free text for adding  extra details for fee charge cap'),
                        ).array(),
                        'OtherFeeType?': type(
                          type({
                            'Code?': OBCodeMnemonicSchema,
                            Description: Description3Schema,
                            Name: Name4Schema,
                          }).describe(
                            'Other fee type code which is not available in the standard code set',
                          ),
                        ).array(),
                      }).describe(
                        'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                      ),
                    ).array(),
                    'FeeRate?': OBRate112Schema,
                    'FeeRateType?': OBInterestRateType1Code1Schema,
                    FeeType: OBFeeType1CodeSchema,
                    'NegotiableIndicator?': type('boolean').describe(
                      'Fee/charge which is usually negotiable rather than a fixed amount',
                    ),
                    'Notes?': type(
                      type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                        )
                        .describe(
                          'Optional additional notes to supplement the fee/charge details.',
                        ),
                    ).array(),
                    'OtherApplicationFrequency?': OBOtherCodeType16Schema,
                    'OtherCalculationFrequency?': OBOtherCodeType17Schema,
                    'OtherFeeCategoryType?': OBOtherCodeType10Schema,
                    'OtherFeeRateType?': OBOtherCodeType18Schema,
                    'OtherFeeType?': OBOtherFeeChargeDetailTypeSchema,
                  }).describe('Other fees/charges details'),
                ).array(),
              ).and(type('unknown[] >= 1')),
              'OtherTariffType?': type({
                'Code?': OBCodeMnemonicSchema,
                Description: Description3Schema,
                Name: Name4Schema,
              }).describe('Other tariff type which is not in the standard list.'),
              'TariffName?': type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
                )
                .describe('Name of the tariff'),
              'TariffType?': type("'TTEL' | 'TTMX' | 'TTOT'").describe(
                'TariffType which defines the fee and charges.',
              ),
            }).describe(
              'Contains details of fees and charges which are not associated with either Overdraft or features/benefits',
            ),
          ).array(),
          'Overdraft?': type({
            'Notes?': type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                )
                .describe('Associated Notes about the overdraft rates'),
            ).array(),
            OverdraftTierBandSet: type(
              type(
                type({
                  'AuthorisedIndicator?': type('boolean').describe(
                    'Indicates if the Overdraft is authorised (Y) or unauthorised (N)',
                  ),
                  'BufferAmount?': type('string')
                    .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                    .describe(
                      'When a customer exceeds their credit limit, a financial institution will not charge the customer unauthorised overdraft charges if they do not exceed by more than the buffer amount. Note: Authorised overdraft charges may still apply.',
                    ),
                  'Identification?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
                    )
                    .describe(
                      'Unique and unambiguous identification of a  Tier Band for a overdraft product.',
                    ),
                  'Notes?': type(
                    type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                      )
                      .describe(
                        'Optional additional notes to supplement the overdraft Tier Band Set details',
                      ),
                  ).array(),
                  'OverdraftFeesCharges?': type(
                    type({
                      'OverdraftFeeChargeCap?': type(
                        type({
                          'CappingPeriod?': OBPeriod1CodeSchema,
                          'FeeCapAmount?': OBAmount10Schema,
                          'FeeCapOccurrence?': Number0Schema,
                          FeeType: type(
                            type(
                              type(
                                "'FBAO' | 'FBAR' | 'FBEB' | 'FBIT' | 'FBOR' | 'FBOS' | 'FBSC' | 'FBTO' | 'FBUB' | 'FBUT' | 'FTOT' | 'FTUT'",
                              ).describe('Fee/charge type which is being capped'),
                            ).array(),
                          ).and(type('unknown[] >= 1')),
                          MinMaxType: OBMinMaxType1CodeSchema,
                          'Notes?': type(
                            type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                              )
                              .describe('Notes related to Overdraft fee charge cap'),
                          ).array(),
                          'OtherFeeType?': type(
                            type({
                              'Code?': OBCodeMnemonicSchema,
                              Description: Description3Schema,
                              Name: Name4Schema,
                            }).describe(
                              'Other fee type code which is not available in the standard code set',
                            ),
                          ).array(),
                        }).describe(
                          'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                        ),
                      ).array(),
                      OverdraftFeeChargeDetail: type(
                        type(
                          type({
                            ApplicationFrequency: OBFeeFrequency1Code0Schema,
                            'CalculationFrequency?': OBFeeFrequency1Code1Schema,
                            'FeeAmount?': OBAmount12Schema,
                            'FeeRate?': OBRate102Schema,
                            'FeeRateType?': OBInterestRateType1Code0Schema,
                            FeeType: OBOverdraftFeeType1CodeSchema,
                            'IncrementalBorrowingAmount?': OBAmount11Schema,
                            'NegotiableIndicator?': type('boolean').describe(
                              'Indicates whether fee and charges are negotiable',
                            ),
                            'Notes?': type(
                              type('string')
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                )
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length <= 2000 ||
                                    ctx.mustBe('at most 2000 characters'),
                                )
                                .describe(
                                  'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                ),
                            ).array(),
                            'OtherApplicationFrequency?': OBOtherCodeType11Schema,
                            'OtherCalculationFrequency?': OBOtherCodeType12Schema,
                            'OtherFeeRateType?': OBOtherCodeType14Schema,
                            'OtherFeeType?': OBOtherCodeType13Schema,
                            'OverdraftControlIndicator?': type('boolean').describe(
                              "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                            ),
                            'OverdraftFeeChargeCap?': type(
                              type({
                                'CappingPeriod?': OBPeriod1CodeSchema,
                                'FeeCapAmount?': OBAmount10Schema,
                                'FeeCapOccurrence?': Number0Schema,
                                FeeType: type(
                                  type(
                                    type(
                                      "'FBAO' | 'FBAR' | 'FBEB' | 'FBIT' | 'FBOR' | 'FBOS' | 'FBSC' | 'FBTO' | 'FBUB' | 'FBUT' | 'FTOT' | 'FTUT'",
                                    ).describe('Fee/charge type which is being capped'),
                                  ).array(),
                                ).and(type('unknown[] >= 1')),
                                MinMaxType: OBMinMaxType1CodeSchema,
                                'Notes?': type(
                                  type('string')
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                    )
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length <= 2000 ||
                                        ctx.mustBe('at most 2000 characters'),
                                    )
                                    .describe('Notes related to Overdraft fee charge cap'),
                                ).array(),
                                'OtherFeeType?': type(
                                  type({
                                    'Code?': OBCodeMnemonicSchema,
                                    Description: Description3Schema,
                                    Name: Name4Schema,
                                  }).describe(
                                    'Other fee type code which is not available in the standard code set',
                                  ),
                                ).array(),
                              }).describe(
                                'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                              ),
                            ).array(),
                          }).describe('Details about the fees/charges'),
                        ).array(),
                      ).and(type('unknown[] >= 1')),
                    }).describe('Overdraft fees and charges details'),
                  ).array(),
                  OverdraftTierBand: type(
                    type(
                      type({
                        'AgreementLengthMax?': type('number.integer').describe(
                          'Specifies the maximum length of a band for a fixed overdraft agreement',
                        ),
                        'AgreementLengthMin?': type('number.integer').describe(
                          'Specifies the minimum length of a band for a fixed overdraft agreement',
                        ),
                        'AgreementPeriod?': type(
                          "'PACT' | 'PDAY' | 'PHYR' | 'PMTH' | 'PQTR' | 'PWEK' | 'PYER'",
                        ).describe('Specifies the period of a fixed length overdraft agreement'),
                        'BankGuaranteedIndicator?': type('boolean').describe(
                          'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it�s part of a government scheme, or whether the rate may vary dependent on the applicant�s circumstances.',
                        ),
                        'EAR?': type('string')
                          .and(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                          .describe(
                            'EAR means Effective Annual Rate and/or Equivalent Annual Rate (frequently\nused interchangeably), being the actual annual interest rate of an Overdraft.',
                          ),
                        'Identification?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
                          )
                          .describe(
                            'Unique and unambiguous identification of a  Tier Band for a overdraft.',
                          ),
                        'Notes?': type(
                          type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                            )
                            .describe(
                              'Optional additional notes to supplement the Tier/band details',
                            ),
                        ).array(),
                        'OverdraftFeesCharges?': type(
                          type({
                            'OverdraftFeeChargeCap?': type(
                              type({
                                'CappingPeriod?': OBPeriod1CodeSchema,
                                'FeeCapAmount?': OBAmount10Schema,
                                'FeeCapOccurrence?': Number0Schema,
                                FeeType: type(
                                  type(
                                    type(
                                      "'FBAO' | 'FBAR' | 'FBEB' | 'FBIT' | 'FBOR' | 'FBOS' | 'FBSC' | 'FBTO' | 'FBUB' | 'FBUT' | 'FTOT' | 'FTUT'",
                                    ).describe('Fee/charge type which is being capped'),
                                  ).array(),
                                ).and(type('unknown[] >= 1')),
                                MinMaxType: OBMinMaxType1CodeSchema,
                                'Notes?': type(
                                  type('string')
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                    )
                                    .narrow(
                                      (data, ctx) =>
                                        [...data].length <= 2000 ||
                                        ctx.mustBe('at most 2000 characters'),
                                    )
                                    .describe('Notes related to Overdraft fee charge cap'),
                                ).array(),
                                'OtherFeeType?': type(
                                  type({
                                    'Code?': OBCodeMnemonicSchema,
                                    Description: Description3Schema,
                                    Name: Name4Schema,
                                  }).describe(
                                    'Other fee type code which is not available in the standard code set',
                                  ),
                                ).array(),
                              }).describe(
                                'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                              ),
                            ).array(),
                            OverdraftFeeChargeDetail: type(
                              type(
                                type({
                                  ApplicationFrequency: OBFeeFrequency1Code0Schema,
                                  'CalculationFrequency?': OBFeeFrequency1Code1Schema,
                                  'FeeAmount?': OBAmount12Schema,
                                  'FeeRate?': OBRate102Schema,
                                  'FeeRateType?': OBInterestRateType1Code0Schema,
                                  FeeType: OBOverdraftFeeType1CodeSchema,
                                  'IncrementalBorrowingAmount?': OBAmount11Schema,
                                  'NegotiableIndicator?': type('boolean').describe(
                                    'Indicates whether fee and charges are negotiable',
                                  ),
                                  'Notes?': type(
                                    type('string')
                                      .narrow(
                                        (data, ctx) =>
                                          [...data].length >= 1 ||
                                          ctx.mustBe('at least 1 character'),
                                      )
                                      .narrow(
                                        (data, ctx) =>
                                          [...data].length <= 2000 ||
                                          ctx.mustBe('at most 2000 characters'),
                                      )
                                      .describe(
                                        'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                      ),
                                  ).array(),
                                  'OtherApplicationFrequency?': OBOtherCodeType11Schema,
                                  'OtherCalculationFrequency?': OBOtherCodeType12Schema,
                                  'OtherFeeRateType?': OBOtherCodeType14Schema,
                                  'OtherFeeType?': OBOtherCodeType13Schema,
                                  'OverdraftControlIndicator?': type('boolean').describe(
                                    "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                  ),
                                  'OverdraftFeeChargeCap?': type(
                                    type({
                                      'CappingPeriod?': OBPeriod1CodeSchema,
                                      'FeeCapAmount?': OBAmount10Schema,
                                      'FeeCapOccurrence?': Number0Schema,
                                      FeeType: type(
                                        type(
                                          type(
                                            "'FBAO' | 'FBAR' | 'FBEB' | 'FBIT' | 'FBOR' | 'FBOS' | 'FBSC' | 'FBTO' | 'FBUB' | 'FBUT' | 'FTOT' | 'FTUT'",
                                          ).describe('Fee/charge type which is being capped'),
                                        ).array(),
                                      ).and(type('unknown[] >= 1')),
                                      MinMaxType: OBMinMaxType1CodeSchema,
                                      'Notes?': type(
                                        type('string')
                                          .narrow(
                                            (data, ctx) =>
                                              [...data].length >= 1 ||
                                              ctx.mustBe('at least 1 character'),
                                          )
                                          .narrow(
                                            (data, ctx) =>
                                              [...data].length <= 2000 ||
                                              ctx.mustBe('at most 2000 characters'),
                                          )
                                          .describe('Notes related to Overdraft fee charge cap'),
                                      ).array(),
                                      'OtherFeeType?': type(
                                        type({
                                          'Code?': OBCodeMnemonicSchema,
                                          Description: Description3Schema,
                                          Name: Name4Schema,
                                        }).describe(
                                          'Other fee type code which is not available in the standard code set',
                                        ),
                                      ).array(),
                                    }).describe(
                                      'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                    ),
                                  ).array(),
                                }).describe('Details about the fees/charges'),
                              ).array(),
                            ).and(type('unknown[] >= 1')),
                          }).describe('Overdraft fees and charges'),
                        ).array(),
                        'OverdraftInterestChargingCoverage?': type(
                          "'INBA' | 'INTI' | 'INWH'",
                        ).describe(
                          'Refers to which interest rate is applied when interests are tiered. For example, if an overdraft balance is �2k and the interest tiers are:- 0-�500 0.1%, 500-1000 0.2%, 1000-10000 0.5%, then the applicable interest rate could either be 0.5% of the entire balance (since the account balance sits in the top interest tier) or (0.1%*500)+(0.2%*500)+(0.5%*1000). In the 1st situation, we say the interest is applied to the �Whole� of the account balance,  and in the 2nd that it is �Tiered�.',
                        ),
                        'TierValueMax?': type('string')
                          .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .describe('Maximum value of Overdraft Tier/Band'),
                        TierValueMin: type('string')
                          .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .describe('Minimum value of Overdraft Tier/Band'),
                      }).describe('Provides overdraft details for a specific tier or band'),
                    ).array(),
                  ).and(type('unknown[] >= 1')),
                  'OverdraftType?': type("'OVCO' | 'OVOD' | 'OVOT'").describe(
                    "An overdraft can either be 'committed' which means that the facility cannot be withdrawn without reasonable notification before it's agreed end date, or 'on demand' which means that the financial institution can demand repayment at any point in time.",
                  ),
                  TierBandMethod: type("'INBA' | 'INTI' | 'INWH'").describe(
                    "The methodology of how overdraft is charged. It can be:\n'Whole'  Where the same charge/rate is applied to the entirety of the overdraft balance (where charges are applicable). \n'Tiered' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount tiers defined by the lending financial organisation\n'Banded' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount bands defined by a government organisation.",
                  ),
                }).describe('Tier band set details'),
              ).array(),
            ).and(type('unknown[] >= 1')),
          }).describe('Borrowing details'),
          'ProductDetails?': type({
            'FeeFreeLength?': type('number.integer').describe(
              'The length/duration of the fee free period',
            ),
            'FeeFreeLengthPeriod?': type(
              "'PACT' | 'PDAY' | 'PHYR' | 'PMTH' | 'PQTR' | 'PWEK' | 'PYER'",
            ).describe('The unit of period (days, weeks, months etc.) of the promotional length'),
            'MonthlyMaximumCharge?': type('string')
              .and(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
              .describe(
                'The maximum relevant charges that could accrue as defined fully in Part 7 of the CMA order',
              ),
            'Notes?': type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                )
                .describe('Optional additional notes to supplement the Core product details'),
            ).array(),
            'OtherSegment?': OBOtherCodeType10Schema,
            'Segment?': type(
              type
                .enumerated(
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
                )
                .describe(
                  'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd ',
                ),
            ).array(),
          }),
          'Repayment?': type({
            'AmountType?': type(
              "'RABD' | 'RABL' | 'RACI' | 'RAFC' | 'RAIO' | 'RALT' | 'USOT'",
            ).describe(
              'The repayment is for paying just the interest only or both interest and capital or bullet amount or balance to date etc',
            ),
            'Notes?': type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                )
                .describe('Optional additional notes to supplement the Repayment'),
            ).array(),
            'OtherAmountType?': type({
              'Code?': OBCodeMnemonicSchema,
              Description: Description3Schema,
              Name: Name4Schema,
            }).describe('Other amount type which is not in the standard code list'),
            'OtherRepaymentFrequency?': type({
              'Code?': OBCodeMnemonicSchema,
              Description: Description3Schema,
              Name: Name4Schema,
            }).describe('Other repayment frequency which is not in the standard code list'),
            'OtherRepaymentType?': type({
              'Code?': OBCodeMnemonicSchema,
              Description: Description3Schema,
              Name: Name4Schema,
            }).describe('Other repayment type which is not in the standard code list'),
            'RepaymentFeeCharges?': type({
              'RepaymentFeeChargeCap?': type(
                type({
                  'CappingPeriod?': OBPeriod1CodeSchema,
                  'FeeCapAmount?': OBAmount14Schema,
                  'FeeCapOccurrence?': Number1Schema,
                  FeeType: type(
                    type(
                      type(
                        "'FEPF' | 'FTOT' | 'FYAF' | 'FYAM' | 'FYAQ' | 'FYCP' | 'FYDB' | 'FYMI' | 'FYXX'",
                      ).describe('Fee/charge type which is being capped'),
                    ).array(),
                  ).and(type('unknown[] >= 1')),
                  MinMaxType: OBMinMaxType1CodeSchema,
                  'Notes?': type(
                    type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                      )
                      .describe('Free text for adding  extra details for fee charge cap'),
                  ).array(),
                  'OtherFeeType?': type(
                    type({
                      'Code?': OBCodeMnemonicSchema,
                      Description: Description3Schema,
                      Name: Name4Schema,
                    }).describe(
                      'Other fee type code which is not available in the standard code set',
                    ),
                  ).array(),
                }).describe(
                  'RepaymentFeeChargeCap sets daily, weekly, monthly, yearly limits on the fees that are charged',
                ),
              ).array(),
              RepaymentFeeChargeDetail: type(
                type(
                  type({
                    ApplicationFrequency: OBFeeFrequency1Code2Schema,
                    CalculationFrequency: OBFeeFrequency1Code3Schema,
                    'FeeAmount?': OBAmount13Schema,
                    'FeeRate?': OBRate112Schema,
                    'FeeRateType?': OBInterestRateType1Code1Schema,
                    FeeType: OBFeeType1CodeSchema,
                    'NegotiableIndicator?': type('boolean').describe(
                      'Fee/charge which is usually negotiable rather than a fixed amount',
                    ),
                    'Notes?': type(
                      type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                        )
                        .describe(
                          'Optional additional notes to supplement the fee/charge details.',
                        ),
                    ).array(),
                    'OtherApplicationFrequency?': OBOtherCodeType16Schema,
                    'OtherCalculationFrequency?': OBOtherCodeType17Schema,
                    'OtherFeeRateType?': OBOtherCodeType18Schema,
                    'OtherFeeType?': OBOtherFeeChargeDetailTypeSchema,
                  }).describe('Details about specific fees/charges that are applied for repayment'),
                ).array(),
              ).and(type('unknown[] >= 1')),
            }).describe(
              'Applicable fee/charges for repayment such as prepayment, full early repayment or non repayment.',
            ),
            'RepaymentFrequency?': type(
              "'SMDA' | 'SMFL' | 'SMFO' | 'SMHY' | 'SMMO' | 'SMOT' | 'SMQU' | 'SMWE' | 'SMYE'",
            ).describe('Repayment frequency'),
            'RepaymentHoliday?': type(
              type({
                'MaxHolidayLength?': type('number.integer').describe(
                  'The maximum length/duration of a Repayment Holiday',
                ),
                'MaxHolidayPeriod?': type(
                  "'PACT' | 'PDAY' | 'PHYR' | 'PMTH' | 'PQTR' | 'PWEK' | 'PYER'",
                ).describe(
                  'The unit of period (days, weeks, months etc.) of the repayment holiday',
                ),
                'Notes?': type(
                  type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                    )
                    .describe('Free text for adding details for repayment holiday'),
                ).array(),
              }).describe('Details of capital repayment holiday if any'),
            ).array(),
            'RepaymentType?': type(
              "'USBA' | 'USBU' | 'USCI' | 'USCS' | 'USER' | 'USFA' | 'USFB' | 'USFI' | 'USIO' | 'USOT' | 'USPF' | 'USRW' | 'USSL'",
            ).describe('Repayment type'),
          }).describe('Repayment details of the Loan product'),
          'SupplementaryData?': OBSupplementaryData1Schema,
        }).describe('Other product type details associated with the account.'),
        'PCA?': OBPCAData1Schema,
        'ProductId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
          .describe(
            'The unique ID that has been internally assigned by the financial institution to each of the current account banking products they market to their retail and/or small to medium enterprise (SME) customers.',
          ),
        'ProductName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The name of the Product used for marketing purposes from a customer perspective. I.e. what the customer would recognise.',
          ),
        ProductType: type(
          "'BusinessCurrentAccount' | 'CommercialCreditCard' | 'Other' | 'PersonalCurrentAccount' | 'SMELoan'",
        ).describe('Product type : Personal Current Account, Business Current Account'),
        'SecondaryProductId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
          .describe(
            'Any secondary Identification which  supports Product Identifier to uniquely identify the current account banking products.',
          ),
      }).describe('Product details associated with the Account'),
    ).array(),
  }).describe('Aligning with the read write specs structure.'),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).describe('Product details of Other Product which is not avaiable in the standard list')

export type OBReadProduct2 = typeof OBReadProduct2Schema.infer

export const ScheduledPaymentDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'The date on which the scheduled payment will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
)

export type ScheduledPaymentDateTime = typeof ScheduledPaymentDateTimeSchema.infer

export const ScheduledPaymentIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
  .describe(
    'A unique and immutable identifier used to identify the scheduled payment resource. This identifier has no meaning to the account owner.',
  )

export type ScheduledPaymentId = typeof ScheduledPaymentIdSchema.infer

export const OBScheduledPayment3Schema = type({
  AccountId: AccountIdSchema,
  'CreditorAccount?': OBCashAccount51Schema,
  'CreditorAgent?': OBBranchAndFinancialInstitutionIdentification51Schema,
  'DebtorReference?': DebtorReferenceSchema,
  InstructedAmount: OBActiveOrHistoricCurrencyAndAmount1Schema,
  'Reference?': ReferenceSchema,
  ScheduledPaymentDateTime: ScheduledPaymentDateTimeSchema,
  'ScheduledPaymentId?': ScheduledPaymentIdSchema,
  ScheduledType: OBExternalScheduleType1CodeSchema,
  '+': 'reject',
})

export type OBScheduledPayment3 = typeof OBScheduledPayment3Schema.infer

export const OBReadScheduledPayment3Schema = type({
  Data: type({ 'ScheduledPayment?': type(OBScheduledPayment3Schema).array() }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
})

export type OBReadScheduledPayment3 = typeof OBReadScheduledPayment3Schema.infer

export const StandingOrderIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
  .describe(
    'A unique and immutable identifier used to identify the standing order resource. This identifier has no meaning to the account owner.',
  )

export type StandingOrderId = typeof StandingOrderIdSchema.infer

export const OBStandingOrder6Schema = type({
  AccountId: AccountIdSchema,
  'CreditorAccount?': OBCashAccount51Schema,
  'CreditorAgent?': OBBranchAndFinancialInstitutionIdentification51Schema,
  'FinalPaymentAmount?': OBActiveOrHistoricCurrencyAndAmount4Schema,
  'FinalPaymentDateTime?': FinalPaymentDateTimeSchema,
  'FirstPaymentAmount?': OBActiveOrHistoricCurrencyAndAmount2Schema,
  'FirstPaymentDateTime?': FirstPaymentDateTimeSchema,
  Frequency: Frequency1Schema,
  'LastPaymentAmount?': OBActiveOrHistoricCurrencyAndAmount11Schema,
  'LastPaymentDateTime?': LastPaymentDateTimeSchema,
  'NextPaymentAmount?': OBActiveOrHistoricCurrencyAndAmount3Schema,
  'NextPaymentDateTime?': NextPaymentDateTimeSchema,
  'NumberOfPayments?': NumberOfPaymentsSchema,
  'Reference?': ReferenceSchema,
  'StandingOrderId?': StandingOrderIdSchema,
  'StandingOrderStatusCode?': OBExternalStandingOrderStatus1CodeSchema,
  'SupplementaryData?': OBSupplementaryData1Schema,
  '+': 'reject',
})

export type OBStandingOrder6 = typeof OBStandingOrder6Schema.infer

export const OBReadStandingOrder6Schema = type({
  Data: type({ 'StandingOrder?': type(OBStandingOrder6Schema).array() }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
})

export type OBReadStandingOrder6 = typeof OBReadStandingOrder6Schema.infer

export const OBReadStatement2Schema = type({
  Data: OBReadDataStatement2Schema,
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
})

export type OBReadStatement2 = typeof OBReadStatement2Schema.infer

export const OBReadTransaction6Schema = type({
  Data: OBReadDataTransaction6Schema,
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
})

export type OBReadTransaction6 = typeof OBReadTransaction6Schema.infer

export const OBScheduledPayment3BasicSchema = type({
  AccountId: AccountIdSchema,
  'DebtorReference?': DebtorReferenceSchema,
  InstructedAmount: OBActiveOrHistoricCurrencyAndAmount1Schema,
  'Reference?': ReferenceSchema,
  ScheduledPaymentDateTime: ScheduledPaymentDateTimeSchema,
  'ScheduledPaymentId?': ScheduledPaymentIdSchema,
  ScheduledType: OBExternalScheduleType1CodeSchema,
  '+': 'reject',
})

export type OBScheduledPayment3Basic = typeof OBScheduledPayment3BasicSchema.infer

export const OBScheduledPayment3DetailSchema = type({
  AccountId: AccountIdSchema,
  CreditorAccount: OBCashAccount51Schema,
  'CreditorAgent?': OBBranchAndFinancialInstitutionIdentification51Schema,
  'DebtorReference?': DebtorReferenceSchema,
  InstructedAmount: OBActiveOrHistoricCurrencyAndAmount1Schema,
  'Reference?': ReferenceSchema,
  ScheduledPaymentDateTime: ScheduledPaymentDateTimeSchema,
  'ScheduledPaymentId?': ScheduledPaymentIdSchema,
  ScheduledType: OBExternalScheduleType1CodeSchema,
  '+': 'reject',
})

export type OBScheduledPayment3Detail = typeof OBScheduledPayment3DetailSchema.infer

export const OBStandingOrder6BasicSchema = type({
  AccountId: AccountIdSchema,
  'FinalPaymentAmount?': OBActiveOrHistoricCurrencyAndAmount4Schema,
  'FinalPaymentDateTime?': FinalPaymentDateTimeSchema,
  'FirstPaymentAmount?': OBActiveOrHistoricCurrencyAndAmount2Schema,
  'FirstPaymentDateTime?': FirstPaymentDateTimeSchema,
  Frequency: Frequency1Schema,
  'LastPaymentAmount?': OBActiveOrHistoricCurrencyAndAmount11Schema,
  'LastPaymentDateTime?': LastPaymentDateTimeSchema,
  'NextPaymentAmount?': OBActiveOrHistoricCurrencyAndAmount3Schema,
  'NextPaymentDateTime?': NextPaymentDateTimeSchema,
  'NumberOfPayments?': NumberOfPaymentsSchema,
  'Reference?': ReferenceSchema,
  'StandingOrderId?': StandingOrderIdSchema,
  'StandingOrderStatusCode?': OBExternalStandingOrderStatus1CodeSchema,
  'SupplementaryData?': OBSupplementaryData1Schema,
  '+': 'reject',
})

export type OBStandingOrder6Basic = typeof OBStandingOrder6BasicSchema.infer

export const OBStandingOrder6DetailSchema = type({
  AccountId: AccountIdSchema,
  CreditorAccount: OBCashAccount51Schema,
  'CreditorAgent?': OBBranchAndFinancialInstitutionIdentification51Schema,
  'FinalPaymentAmount?': OBActiveOrHistoricCurrencyAndAmount4Schema,
  'FinalPaymentDateTime?': FinalPaymentDateTimeSchema,
  'FirstPaymentAmount?': OBActiveOrHistoricCurrencyAndAmount2Schema,
  'FirstPaymentDateTime?': FirstPaymentDateTimeSchema,
  Frequency: Frequency1Schema,
  'LastPaymentAmount?': OBActiveOrHistoricCurrencyAndAmount11Schema,
  'LastPaymentDateTime?': LastPaymentDateTimeSchema,
  'NextPaymentAmount?': OBActiveOrHistoricCurrencyAndAmount3Schema,
  'NextPaymentDateTime?': NextPaymentDateTimeSchema,
  'NumberOfPayments?': NumberOfPaymentsSchema,
  'Reference?': ReferenceSchema,
  'StandingOrderId?': StandingOrderIdSchema,
  'StandingOrderStatusCode?': OBExternalStandingOrderStatus1CodeSchema,
  'SupplementaryData?': OBSupplementaryData1Schema,
  '+': 'reject',
})

export type OBStandingOrder6Detail = typeof OBStandingOrder6DetailSchema.infer

export const OBStatement2BasicSchema = type({
  AccountId: AccountIdSchema,
  CreationDateTime: CreationDateTimeSchema,
  EndDateTime: EndDateTimeSchema,
  StartDateTime: StartDateTimeSchema,
  'StatementBenefit?': type(
    type({
      Amount: OBActiveOrHistoricCurrencyAndAmount5Schema,
      Type: OBExternalStatementBenefitType1CodeSchema,
    }).describe(
      'Set of elements used to provide details of a benefit or reward amount for the statement resource.',
    ),
  ).array(),
  'StatementDateTime?': type(
    type({ DateTime: DateTimeSchema, Type: OBExternalStatementDateTimeType1CodeSchema }).describe(
      'Set of elements used to provide details of a generic date time for the statement resource.',
    ),
  ).array(),
  'StatementDescription?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
      .describe('Other descriptions that may be available for the statement resource.'),
  ).array(),
  'StatementFee?': type(
    type({
      Amount: OBActiveOrHistoricCurrencyAndAmount6Schema,
      CreditDebitIndicator: OBCreditDebitCode0Schema,
      'Description?': Description1Schema,
      'Frequency?': OBExternalStatementFeeFrequency1CodeSchema,
      'Rate?': OBRate10Schema,
      'RateType?': OBExternalStatementFeeRateType1CodeSchema,
      Type: OBExternalStatementFeeType1CodeSchema,
    }).describe('Set of elements used to provide details of a fee for the statement resource.'),
  ).array(),
  'StatementId?': StatementIdSchema,
  'StatementInterest?': type(
    type({
      Amount: OBActiveOrHistoricCurrencyAndAmount7Schema,
      CreditDebitIndicator: OBCreditDebitCode0Schema,
      'Description?': Description2Schema,
      'Frequency?': OBExternalStatementInterestFrequency1CodeSchema,
      'Rate?': OBRate11Schema,
      'RateType?': OBExternalStatementInterestRateType1CodeSchema,
      Type: OBExternalStatementInterestType1CodeSchema,
    }).describe(
      'Set of elements used to provide details of a generic interest amount related to the statement resource.',
    ),
  ).array(),
  'StatementRate?': type(
    type({ Rate: RateSchema, Type: OBExternalStatementRateType1CodeSchema }).describe(
      'Set of elements used to provide details of a generic rate related to the statement resource.',
    ),
  ).array(),
  'StatementReference?': StatementReferenceSchema,
  'StatementValue?': type(
    type({ Type: OBExternalStatementValueType1CodeSchema, Value: ValueSchema }).describe(
      'Set of elements used to provide details of a generic number value related to the statement resource.',
    ),
  ).array(),
  Type: OBExternalStatementType1CodeSchema,
  '+': 'reject',
}).describe('Provides further details on a statement resource.')

export type OBStatement2Basic = typeof OBStatement2BasicSchema.infer

export const OBStatement2DetailSchema = type({
  AccountId: AccountIdSchema,
  CreationDateTime: CreationDateTimeSchema,
  EndDateTime: EndDateTimeSchema,
  StartDateTime: StartDateTimeSchema,
  'StatementAmount?': type(
    type({
      Amount: OBActiveOrHistoricCurrencyAndAmount8Schema,
      CreditDebitIndicator: OBCreditDebitCode0Schema,
      Type: OBExternalStatementAmountType1CodeSchema,
    }).describe(
      'Set of elements used to provide details of a generic amount for the statement resource.',
    ),
  ).array(),
  'StatementBenefit?': type(
    type({
      Amount: OBActiveOrHistoricCurrencyAndAmount5Schema,
      Type: OBExternalStatementBenefitType1CodeSchema,
    }).describe(
      'Set of elements used to provide details of a benefit or reward amount for the statement resource.',
    ),
  ).array(),
  'StatementDateTime?': type(
    type({ DateTime: DateTimeSchema, Type: OBExternalStatementDateTimeType1CodeSchema }).describe(
      'Set of elements used to provide details of a generic date time for the statement resource.',
    ),
  ).array(),
  'StatementDescription?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
      .describe('Other descriptions that may be available for the statement resource.'),
  ).array(),
  'StatementFee?': type(
    type({
      Amount: OBActiveOrHistoricCurrencyAndAmount6Schema,
      CreditDebitIndicator: OBCreditDebitCode0Schema,
      'Description?': Description1Schema,
      'Frequency?': OBExternalStatementFeeFrequency1CodeSchema,
      'Rate?': OBRate10Schema,
      'RateType?': OBExternalStatementFeeRateType1CodeSchema,
      Type: OBExternalStatementFeeType1CodeSchema,
    }).describe('Set of elements used to provide details of a fee for the statement resource.'),
  ).array(),
  'StatementId?': StatementIdSchema,
  'StatementInterest?': type(
    type({
      Amount: OBActiveOrHistoricCurrencyAndAmount7Schema,
      CreditDebitIndicator: OBCreditDebitCode0Schema,
      'Description?': Description2Schema,
      'Frequency?': OBExternalStatementInterestFrequency1CodeSchema,
      'Rate?': OBRate11Schema,
      'RateType?': OBExternalStatementInterestRateType1CodeSchema,
      Type: OBExternalStatementInterestType1CodeSchema,
    }).describe(
      'Set of elements used to provide details of a generic interest amount related to the statement resource.',
    ),
  ).array(),
  'StatementRate?': type(
    type({ Rate: RateSchema, Type: OBExternalStatementRateType1CodeSchema }).describe(
      'Set of elements used to provide details of a generic rate related to the statement resource.',
    ),
  ).array(),
  'StatementReference?': StatementReferenceSchema,
  'StatementValue?': type(
    type({ Type: OBExternalStatementValueType1CodeSchema, Value: ValueSchema }).describe(
      'Set of elements used to provide details of a generic number value related to the statement resource.',
    ),
  ).array(),
  Type: OBExternalStatementType1CodeSchema,
  '+': 'reject',
}).describe('Provides further details on a statement resource.')

export type OBStatement2Detail = typeof OBStatement2DetailSchema.infer

export const OBTransaction6BasicSchema = type({
  AccountId: AccountIdSchema,
  'AddressLine?': AddressLineSchema,
  Amount: OBActiveOrHistoricCurrencyAndAmount9Schema,
  'BankTransactionCode?': OBBankTransactionCodeStructure1Schema,
  BookingDateTime: BookingDateTimeSchema,
  'CardInstrument?': OBTransactionCardInstrument1Schema,
  'ChargeAmount?': OBActiveOrHistoricCurrencyAndAmount10Schema,
  CreditDebitIndicator: OBCreditDebitCode1Schema,
  'CurrencyExchange?': OBCurrencyExchange5Schema,
  'ProprietaryBankTransactionCode?': ProprietaryBankTransactionCodeStructure1Schema,
  'StatementReference?': type(StatementReferenceSchema).array(),
  Status: OBEntryStatus1CodeSchema,
  'SupplementaryData?': OBSupplementaryData1Schema,
  'TransactionId?': TransactionIdSchema,
  'TransactionMutability?': OBTransactionMutability1CodeSchema,
  'TransactionReference?': TransactionReferenceSchema,
  'ValueDateTime?': ValueDateTimeSchema,
  '+': 'reject',
}).describe('Provides further details on an entry in the report.')

export type OBTransaction6Basic = typeof OBTransaction6BasicSchema.infer

export const OBTransaction6DetailSchema = type({
  AccountId: AccountIdSchema,
  'AddressLine?': AddressLineSchema,
  Amount: OBActiveOrHistoricCurrencyAndAmount9Schema,
  'Balance?': OBTransactionCashBalanceSchema,
  'BankTransactionCode?': OBBankTransactionCodeStructure1Schema,
  BookingDateTime: BookingDateTimeSchema,
  'CardInstrument?': OBTransactionCardInstrument1Schema,
  'ChargeAmount?': OBActiveOrHistoricCurrencyAndAmount10Schema,
  CreditDebitIndicator: OBCreditDebitCode1Schema,
  'CreditorAccount?': OBCashAccount60Schema,
  'CreditorAgent?': OBBranchAndFinancialInstitutionIdentification61Schema,
  'CurrencyExchange?': OBCurrencyExchange5Schema,
  'DebtorAccount?': OBCashAccount61Schema,
  'DebtorAgent?': OBBranchAndFinancialInstitutionIdentification62Schema,
  'MerchantDetails?': OBMerchantDetails1Schema,
  'ProprietaryBankTransactionCode?': ProprietaryBankTransactionCodeStructure1Schema,
  'StatementReference?': type(StatementReferenceSchema).array(),
  Status: OBEntryStatus1CodeSchema,
  'SupplementaryData?': OBSupplementaryData1Schema,
  'TransactionId?': TransactionIdSchema,
  'TransactionInformation?': TransactionInformationSchema,
  'TransactionMutability?': OBTransactionMutability1CodeSchema,
  'TransactionReference?': TransactionReferenceSchema,
  'ValueDateTime?': ValueDateTimeSchema,
  '+': 'reject',
}).describe('Provides further details on an entry in the report.')

export type OBTransaction6Detail = typeof OBTransaction6DetailSchema.infer

export const AccountIdParamsSchema = type('string')
export const AuthorizationParamsSchema = type('string')
export const ConsentIdParamsSchema = type('string')
export const FromBookingDateTimeParamParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const FromStatementDateTimeParamParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const StatementIdParamsSchema = type('string')
export const ToBookingDateTimeParamParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const ToStatementDateTimeParamParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const XCustomerUserAgentParamsSchema = type('string')
export const XFapiAuthDateParamsSchema = type('string').and(
  /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
)
export const XFapiCustomerIpAddressParamsSchema = type('string')
export const XFapiInteractionIdParamsSchema = type('string')
export const XIdempotencyKeyParamsSchema = type('string')
  .and(/^(?!\s)(.*)(\S)$/)
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
export const XJwsSignatureParamsSchema = type('string')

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
      schema: type('string'),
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
      schema: type('string'),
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
      schema: type('string'),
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
      schema: type('string'),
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
      schema: type('string'),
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
      schema: type('string'),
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
      schema: type('string'),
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
      schema: type('string'),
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
      schema: type('string'),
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
      schema: type('string'),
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
      schema: type('string'),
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
      schema: type('string'),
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
      schema: type('string'),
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
      schema: type('string'),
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
      schema: type('string'),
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
      schema: type('string'),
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
      schema: type('string'),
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
      schema: type('string'),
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
      schema: type('string'),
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
      schema: type('string'),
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
      schema: type('string'),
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
      schema: type('string'),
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
      schema: type('string'),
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
      schema: type('string'),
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
      schema: type('string'),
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
      schema: type('string'),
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
      schema: type('string'),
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
      schema: type('string'),
    },
  },
}
export const _204AccountAccessConsentsConsentIdDeletedResponse = {
  description: 'Account Access Consents Deleted',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: type('string'),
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
      schema: type('string'),
    },
  },
}
export const _401ErrorResponse = {
  description: 'Unauthorized',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: type('string'),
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
      schema: type('string'),
    },
  },
}
export const _404ErrorResponse = {
  description: 'Not found',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: type('string'),
    },
  },
}
export const _405ErrorResponse = {
  description: 'Method Not Allowed',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: type('string'),
    },
  },
}
export const _406ErrorResponse = {
  description: 'Not Acceptable',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: type('string'),
    },
  },
}
export const _415ErrorResponse = {
  description: 'Unsupported Media Type',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: type('string'),
    },
  },
}
export const _429ErrorResponse = {
  description: 'Too Many Requests',
  headers: {
    'Retry-After': { description: 'Number in seconds to wait', schema: type('number.integer') },
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: type('string'),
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
      schema: type('string'),
    },
  },
}

export const postAccountAccessConsentsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-customer-user-agent?': 'string',
    })['~standard'],
  },
  json: { '~standard': OBReadConsent1Schema['~standard'] },
  response: { '~standard': OBReadConsentResponse1Schema['~standard'] },
})

export const getAccountAccessConsentsConsentIdHandler = defineHandler({
  param: { '~standard': type({ ConsentId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-customer-user-agent?': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadConsentResponse1Schema['~standard'] },
})

export const deleteAccountAccessConsentsConsentIdHandler = defineHandler({
  param: { '~standard': type({ ConsentId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-customer-user-agent?': 'string',
    })['~standard'],
  },
})

export const getAccountsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-customer-user-agent?': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadAccount6Schema['~standard'] },
})

export const getAccountsAccountIdHandler = defineHandler({
  param: { '~standard': type({ AccountId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-customer-user-agent?': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadAccount6Schema['~standard'] },
})

export const getAccountsAccountIdBalancesHandler = defineHandler({
  param: { '~standard': type({ AccountId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-customer-user-agent?': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadBalance1Schema['~standard'] },
})

export const getAccountsAccountIdBeneficiariesHandler = defineHandler({
  param: { '~standard': type({ AccountId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-customer-user-agent?': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadBeneficiary5Schema['~standard'] },
})

export const getAccountsAccountIdDirectDebitsHandler = defineHandler({
  param: { '~standard': type({ AccountId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-customer-user-agent?': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadDirectDebit2Schema['~standard'] },
})

export const getAccountsAccountIdOffersHandler = defineHandler({
  param: { '~standard': type({ AccountId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-customer-user-agent?': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadOffer1Schema['~standard'] },
})

export const getAccountsAccountIdPartiesHandler = defineHandler({
  param: { '~standard': type({ AccountId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-customer-user-agent?': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadParty3Schema['~standard'] },
})

export const getAccountsAccountIdPartyHandler = defineHandler({
  param: { '~standard': type({ AccountId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-customer-user-agent?': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadParty2Schema['~standard'] },
})

export const getAccountsAccountIdProductHandler = defineHandler({
  param: { '~standard': type({ AccountId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-customer-user-agent?': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadProduct2Schema['~standard'] },
})

export const getAccountsAccountIdScheduledPaymentsHandler = defineHandler({
  param: { '~standard': type({ AccountId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-customer-user-agent?': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadScheduledPayment3Schema['~standard'] },
})

export const getAccountsAccountIdStandingOrdersHandler = defineHandler({
  param: { '~standard': type({ AccountId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-customer-user-agent?': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadStandingOrder6Schema['~standard'] },
})

export const getAccountsAccountIdStatementsHandler = defineHandler({
  param: { '~standard': type({ AccountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fromStatementDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'toStatementDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-customer-user-agent?': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadStatement2Schema['~standard'] },
})

export const getAccountsAccountIdStatementsStatementIdHandler = defineHandler({
  param: { '~standard': type({ StatementId: 'string', AccountId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-customer-user-agent?': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadStatement2Schema['~standard'] },
})

export const getAccountsAccountIdStatementsStatementIdFileHandler = defineHandler({
  param: { '~standard': type({ StatementId: 'string', AccountId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-customer-user-agent?': 'string',
    })['~standard'],
  },
  response: { '~standard': FileSchema['~standard'] },
})

export const getAccountsAccountIdStatementsStatementIdTransactionsHandler = defineHandler({
  param: { '~standard': type({ StatementId: 'string', AccountId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-customer-user-agent?': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadTransaction6Schema['~standard'] },
})

export const getAccountsAccountIdTransactionsHandler = defineHandler({
  param: { '~standard': type({ AccountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fromBookingDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'toBookingDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-customer-user-agent?': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadTransaction6Schema['~standard'] },
})

export const getBalancesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-customer-user-agent?': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadBalance1Schema['~standard'] },
})

export const getBeneficiariesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-customer-user-agent?': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadBeneficiary5Schema['~standard'] },
})

export const getDirectDebitsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-customer-user-agent?': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadDirectDebit2Schema['~standard'] },
})

export const getOffersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-customer-user-agent?': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadOffer1Schema['~standard'] },
})

export const getPartyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-customer-user-agent?': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadParty2Schema['~standard'] },
})

export const getProductsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-customer-user-agent?': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadProduct2Schema['~standard'] },
})

export const getScheduledPaymentsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-customer-user-agent?': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadScheduledPayment3Schema['~standard'] },
})

export const getStandingOrdersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-customer-user-agent?': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadStandingOrder6Schema['~standard'] },
})

export const getStatementsHandler = defineHandler({
  query: {
    '~standard': type({
      'fromStatementDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'toStatementDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-customer-user-agent?': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadStatement2Schema['~standard'] },
})

export const getTransactionsHandler = defineHandler({
  query: {
    '~standard': type({
      'fromBookingDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'toBookingDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-customer-user-agent?': 'string',
    })['~standard'],
  },
  response: { '~standard': OBReadTransaction6Schema['~standard'] },
})
