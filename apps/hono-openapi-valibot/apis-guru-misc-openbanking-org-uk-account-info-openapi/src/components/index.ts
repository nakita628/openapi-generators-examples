import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AccountIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
    v.description(
      'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
    ),
  ),
  v.metadata({ ref: 'AccountId' }),
)

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const ActiveOrHistoricCurrencyCode0Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
    v.description(
      'Identification of the currency in which the account is held. \nUsage: Currency should only be used in case one and the same account number covers several currencies\nand the initiating party needs to identify which currency needs to be used for settlement on the account.',
    ),
  ),
  v.metadata({ ref: 'ActiveOrHistoricCurrencyCode_0' }),
)

export type ActiveOrHistoricCurrencyCode0 = v.InferOutput<
  typeof ActiveOrHistoricCurrencyCode0Schema
>

export const ActiveOrHistoricCurrencyCode1Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
    v.description(
      'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
    ),
  ),
  v.metadata({ ref: 'ActiveOrHistoricCurrencyCode_1' }),
)

export type ActiveOrHistoricCurrencyCode1 = v.InferOutput<
  typeof ActiveOrHistoricCurrencyCode1Schema
>

export const AddressLineSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
    v.description(
      'Information that locates and identifies a specific address for a transaction entry, that is presented in free format text.',
    ),
  ),
  v.metadata({ ref: 'AddressLine' }),
)

export type AddressLine = v.InferOutput<typeof AddressLineSchema>

export const BeneficiaryIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
    v.description(
      'A unique and immutable identifier used to identify the beneficiary resource. This identifier has no meaning to the account owner.',
    ),
  ),
  v.metadata({ ref: 'BeneficiaryId' }),
)

export type BeneficiaryId = v.InferOutput<typeof BeneficiaryIdSchema>

export const BookingDateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      "Date and time when a transaction entry is posted to an account on the account servicer's books.\nUsage: Booking date is the expected booking date, unless the status is booked, in which case it is the actual booking date.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
    ),
  ),
  v.metadata({ ref: 'BookingDateTime' }),
)

export type BookingDateTime = v.InferOutput<typeof BookingDateTimeSchema>

export const BuildingNumberSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
    v.description('Number that identifies the position of a building on a street.'),
  ),
  v.metadata({ ref: 'BuildingNumber' }),
)

export type BuildingNumber = v.InferOutput<typeof BuildingNumberSchema>

export const CountryCodeSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[A-Z]{2,2}$/)),
    v.description('Nation with its own government, occupying a particular territory.'),
  ),
  v.metadata({ ref: 'CountryCode' }),
)

export type CountryCode = v.InferOutput<typeof CountryCodeSchema>

export const CountrySubDivisionSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
    v.description('Identifies a subdivision of a country eg, state, region, county.'),
  ),
  v.metadata({ ref: 'CountrySubDivision' }),
)

export type CountrySubDivision = v.InferOutput<typeof CountrySubDivisionSchema>

export const CreationDateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
  ),
  v.metadata({ ref: 'CreationDateTime' }),
)

export type CreationDateTime = v.InferOutput<typeof CreationDateTimeSchema>

export const DateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'Date and time associated with the date time type.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
  ),
  v.metadata({ ref: 'DateTime' }),
)

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const DebtorReferenceSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
    v.description(
      'A reference value provided by the PSU to the PISP while setting up the scheduled payment.',
    ),
  ),
  v.metadata({ ref: 'DebtorReference' }),
)

export type DebtorReference = v.InferOutput<typeof DebtorReferenceSchema>

export const Description0Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
    v.description('Specifies the description of the account type.'),
  ),
  v.metadata({ ref: 'Description_0' }),
)

export type Description0 = v.InferOutput<typeof Description0Schema>

export const Description1Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
    v.description('Description that may be available for the statement fee.'),
  ),
  v.metadata({ ref: 'Description_1' }),
)

export type Description1 = v.InferOutput<typeof Description1Schema>

export const Description2Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
    v.description('Description that may be available for the statement interest.'),
  ),
  v.metadata({ ref: 'Description_2' }),
)

export type Description2 = v.InferOutput<typeof Description2Schema>

export const Description3Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
    v.description('Description to describe the purpose of the code'),
  ),
  v.metadata({ ref: 'Description_3' }),
)

export type Description3 = v.InferOutput<typeof Description3Schema>

export const DirectDebitIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
    v.description(
      'A unique and immutable identifier used to identify the direct debit resource. This identifier has no meaning to the account owner.',
    ),
  ),
  v.metadata({ ref: 'DirectDebitId' }),
)

export type DirectDebitId = v.InferOutput<typeof DirectDebitIdSchema>

export const EmailAddressSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
    v.description('Address for electronic mail (e-mail).'),
  ),
  v.metadata({ ref: 'EmailAddress' }),
)

export type EmailAddress = v.InferOutput<typeof EmailAddressSchema>

export const EndDateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'Date and time at which the statement period ends.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
  ),
  v.metadata({ ref: 'EndDateTime' }),
)

export type EndDateTime = v.InferOutput<typeof EndDateTimeSchema>

export const FileSchema = v.pipe(v.partial(v.object({})), v.metadata({ ref: 'File' }))

export type File = v.InferOutput<typeof FileSchema>

export const FinalPaymentDateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
  ),
  v.metadata({ ref: 'FinalPaymentDateTime' }),
)

export type FinalPaymentDateTime = v.InferOutput<typeof FinalPaymentDateTimeSchema>

export const FirstPaymentDateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
  ),
  v.metadata({ ref: 'FirstPaymentDateTime' }),
)

export type FirstPaymentDateTime = v.InferOutput<typeof FirstPaymentDateTimeSchema>

export const Frequency0Schema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
      ),
    ),
    v.description(
      'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED)\nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
    ),
  ),
  v.metadata({ ref: 'Frequency_0' }),
)

export type Frequency0 = v.InferOutput<typeof Frequency0Schema>

export const Frequency1Schema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(NotKnown)$|^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
      ),
    ),
    v.description(
      'Individual Definitions:\nNotKnown - Not Known\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlDay - An interval specified in number of calendar days (02 to 31)\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-05 to -01, 01 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED)\nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December.\nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December.\nIndividual Patterns:\nNotKnown (ScheduleCode)\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlDay:NoOfDay (ScheduleCode + NoOfDay)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nNotKnown\nEvryDay\nEvryWorkgDay\nIntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1])\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(NotKnown)$|^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
    ),
  ),
  v.metadata({ ref: 'Frequency_1' }),
)

export type Frequency1 = v.InferOutput<typeof Frequency1Schema>

export const FullLegalNameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
    v.description('Specifies a character string with a maximum length of 350 characters.'),
  ),
  v.metadata({ ref: 'FullLegalName' }),
)

export type FullLegalName = v.InferOutput<typeof FullLegalNameSchema>

export const ISODateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
  ),
  v.metadata({ ref: 'ISODateTime' }),
)

export type ISODateTime = v.InferOutput<typeof ISODateTimeSchema>

export const Identification0Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
    v.description(
      'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
    ),
  ),
  v.metadata({ ref: 'Identification_0' }),
)

export type Identification0 = v.InferOutput<typeof Identification0Schema>

export const Identification1Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
    v.description('Unique and unambiguous identification of the servicing institution.'),
  ),
  v.metadata({ ref: 'Identification_1' }),
)

export type Identification1 = v.InferOutput<typeof Identification1Schema>

export const Identification2Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
    v.description(
      'Unique and unambiguous identification of a financial institution or a branch of a financial institution.',
    ),
  ),
  v.metadata({ ref: 'Identification_2' }),
)

export type Identification2 = v.InferOutput<typeof Identification2Schema>

export const LastPaymentDateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date on which the last (most recent) payment for a Standing Order schedule was made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
  ),
  v.metadata({ ref: 'LastPaymentDateTime' }),
)

export type LastPaymentDateTime = v.InferOutput<typeof LastPaymentDateTimeSchema>

export const LinksSchema = v.pipe(
  v.pipe(
    v.strictObject({
      First: v.optional(v.pipe(v.string(), v.url())),
      Last: v.optional(v.pipe(v.string(), v.url())),
      Next: v.optional(v.pipe(v.string(), v.url())),
      Prev: v.optional(v.pipe(v.string(), v.url())),
      Self: v.pipe(v.string(), v.url()),
    }),
    v.description('Links relevant to the payload'),
  ),
  v.metadata({ ref: 'Links' }),
)

export type Links = v.InferOutput<typeof LinksSchema>

export const MandateIdentificationSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
    v.description(
      'Direct Debit reference. For AUDDIS service users provide Core Reference. For non AUDDIS service users provide Core reference if possible or last used reference.',
    ),
  ),
  v.metadata({ ref: 'MandateIdentification' }),
)

export type MandateIdentification = v.InferOutput<typeof MandateIdentificationSchema>

export const MaturityDateSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'Maturity date of the account.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
  ),
  v.metadata({ ref: 'MaturityDate' }),
)

export type MaturityDate = v.InferOutput<typeof MaturityDateSchema>

export const MetaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        FirstAvailableDateTime: ISODateTimeSchema,
        LastAvailableDateTime: ISODateTimeSchema,
        TotalPages: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    v.description('Meta Data relevant to the payload'),
  ),
  v.metadata({ ref: 'Meta' }),
)

export type Meta = v.InferOutput<typeof MetaSchema>

export const ModelSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'Model' }),
)

export type Model = v.InferOutput<typeof ModelSchema>

export const Name0Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
    v.description(
      "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
    ),
  ),
  v.metadata({ ref: 'Name_0' }),
)

export type Name0 = v.InferOutput<typeof Name0Schema>

export const Name1Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
    v.description(
      'Name by which an agent is known and which is usually used to identify that agent.',
    ),
  ),
  v.metadata({ ref: 'Name_1' }),
)

export type Name1 = v.InferOutput<typeof Name1Schema>

export const Name2Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
    v.description('Name of Service User.'),
  ),
  v.metadata({ ref: 'Name_2' }),
)

export type Name2 = v.InferOutput<typeof Name2Schema>

export const Name3Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
    v.description(
      'Name by which a party is known and which is usually used to identify that party.',
    ),
  ),
  v.metadata({ ref: 'Name_3' }),
)

export type Name3 = v.InferOutput<typeof Name3Schema>

export const Name4Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
    v.description('Long name associated with the code'),
  ),
  v.metadata({ ref: 'Name_4' }),
)

export type Name4 = v.InferOutput<typeof Name4Schema>

export const NextPaymentDateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date on which the next payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
  ),
  v.metadata({ ref: 'NextPaymentDateTime' }),
)

export type NextPaymentDateTime = v.InferOutput<typeof NextPaymentDateTimeSchema>

export const NicknameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
    v.description(
      'The nickname of the account, assigned by the account owner in order to provide an additional means of identification of the account.',
    ),
  ),
  v.metadata({ ref: 'Nickname' }),
)

export type Nickname = v.InferOutput<typeof NicknameSchema>

export const NumberOfPaymentsSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
    v.description(
      'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
    ),
  ),
  v.metadata({ ref: 'NumberOfPayments' }),
)

export type NumberOfPayments = v.InferOutput<typeof NumberOfPaymentsSchema>

export const Number0Schema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it�s part of a government scheme, or whether the rate may vary dependent on the applicant�s circumstances.',
    ),
  ),
  v.metadata({ ref: 'Number_0' }),
)

export type Number0 = v.InferOutput<typeof Number0Schema>

export const Number1Schema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
    ),
  ),
  v.metadata({ ref: 'Number_1' }),
)

export type Number1 = v.InferOutput<typeof Number1Schema>

export const OBExternalAccountIdentification4CodeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Name of the identification scheme, in a coded form as published in an external list.',
    ),
  ),
  v.metadata({ ref: 'OBExternalAccountIdentification4Code' }),
)

export type OBExternalAccountIdentification4Code = v.InferOutput<
  typeof OBExternalAccountIdentification4CodeSchema
>

export const SecondaryIdentificationSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(34)),
    v.description(
      'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
    ),
  ),
  v.metadata({ ref: 'SecondaryIdentification' }),
)

export type SecondaryIdentification = v.InferOutput<typeof SecondaryIdentificationSchema>

export const OBExternalAccountSubType1CodeSchema = v.pipe(
  v.pipe(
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
    v.description('Specifies the sub type of account (product family group).'),
  ),
  v.metadata({ ref: 'OBExternalAccountSubType1Code' }),
)

export type OBExternalAccountSubType1Code = v.InferOutput<
  typeof OBExternalAccountSubType1CodeSchema
>

export const OBExternalAccountType1CodeSchema = v.pipe(
  v.pipe(
    v.picklist(['Business', 'Personal']),
    v.description('Specifies the type of account (personal or business).'),
  ),
  v.metadata({ ref: 'OBExternalAccountType1Code' }),
)

export type OBExternalAccountType1Code = v.InferOutput<typeof OBExternalAccountType1CodeSchema>

export const OBExternalFinancialInstitutionIdentification4CodeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Name of the identification scheme, in a coded form as published in an external list.',
    ),
  ),
  v.metadata({ ref: 'OBExternalFinancialInstitutionIdentification4Code' }),
)

export type OBExternalFinancialInstitutionIdentification4Code = v.InferOutput<
  typeof OBExternalFinancialInstitutionIdentification4CodeSchema
>

export const OBBranchAndFinancialInstitutionIdentification50Schema = v.pipe(
  v.pipe(
    v.object({
      Identification: Identification1Schema,
      SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema,
    }),
    v.description(
      'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.',
    ),
  ),
  v.metadata({ ref: 'OBBranchAndFinancialInstitutionIdentification5_0' }),
)

export type OBBranchAndFinancialInstitutionIdentification50 = v.InferOutput<
  typeof OBBranchAndFinancialInstitutionIdentification50Schema
>

export const OBAccountStatus1CodeSchema = v.pipe(
  v.pipe(
    v.picklist(['Deleted', 'Disabled', 'Enabled', 'Pending', 'ProForma']),
    v.description('Specifies the status of account resource in code form.'),
  ),
  v.metadata({ ref: 'OBAccountStatus1Code' }),
)

export type OBAccountStatus1Code = v.InferOutput<typeof OBAccountStatus1CodeSchema>

export const StatusUpdateDateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
  ),
  v.metadata({ ref: 'StatusUpdateDateTime' }),
)

export type StatusUpdateDateTime = v.InferOutput<typeof StatusUpdateDateTimeSchema>

export const OBAccount4Schema = v.pipe(
  v.pipe(
    v.object({
      Account: v.optional(
        v.array(
          v.pipe(
            v.object({
              Identification: Identification0Schema,
              Name: v.optional(Name0Schema),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            }),
            v.description('Provides the details to identify an account.'),
          ),
        ),
      ),
      AccountId: AccountIdSchema,
      AccountSubType: OBExternalAccountSubType1CodeSchema,
      AccountType: OBExternalAccountType1CodeSchema,
      Currency: ActiveOrHistoricCurrencyCode0Schema,
      Description: v.optional(Description0Schema),
      Nickname: v.optional(NicknameSchema),
      Servicer: v.optional(OBBranchAndFinancialInstitutionIdentification50Schema),
      Status: v.optional(OBAccountStatus1CodeSchema),
      StatusUpdateDateTime: v.optional(StatusUpdateDateTimeSchema),
    }),
    v.description(
      'Unambiguous identification of the account to which credit and debit entries are made.',
    ),
  ),
  v.metadata({ ref: 'OBAccount4' }),
)

export type OBAccount4 = v.InferOutput<typeof OBAccount4Schema>

export const OBAccount4BasicSchema = v.pipe(
  v.pipe(
    v.object({
      AccountId: AccountIdSchema,
      AccountSubType: OBExternalAccountSubType1CodeSchema,
      AccountType: OBExternalAccountType1CodeSchema,
      Currency: ActiveOrHistoricCurrencyCode0Schema,
      Description: v.optional(Description0Schema),
      Nickname: v.optional(NicknameSchema),
      Status: v.optional(OBAccountStatus1CodeSchema),
      StatusUpdateDateTime: v.optional(StatusUpdateDateTimeSchema),
    }),
    v.description(
      'Unambiguous identification of the account to which credit and debit entries are made.',
    ),
  ),
  v.metadata({ ref: 'OBAccount4Basic' }),
)

export type OBAccount4Basic = v.InferOutput<typeof OBAccount4BasicSchema>

export const OBAccount4DetailSchema = v.pipe(
  v.pipe(
    v.object({
      Account: v.array(
        v.pipe(
          v.object({
            Identification: Identification0Schema,
            Name: v.optional(Name0Schema),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
          }),
          v.description('Provides the details to identify an account.'),
        ),
      ),
      AccountId: AccountIdSchema,
      AccountSubType: OBExternalAccountSubType1CodeSchema,
      AccountType: OBExternalAccountType1CodeSchema,
      Currency: ActiveOrHistoricCurrencyCode0Schema,
      Description: v.optional(Description0Schema),
      Nickname: v.optional(NicknameSchema),
      Servicer: v.optional(OBBranchAndFinancialInstitutionIdentification50Schema),
      Status: v.optional(OBAccountStatus1CodeSchema),
      StatusUpdateDateTime: v.optional(StatusUpdateDateTimeSchema),
    }),
    v.description(
      'Unambiguous identification of the account to which credit and debit entries are made.',
    ),
  ),
  v.metadata({ ref: 'OBAccount4Detail' }),
)

export type OBAccount4Detail = v.InferOutput<typeof OBAccount4DetailSchema>

export const OpeningDateSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'Date on which the account and related basic services are effectively operational for the account owner.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
  ),
  v.metadata({ ref: 'OpeningDate' }),
)

export type OpeningDate = v.InferOutput<typeof OpeningDateSchema>

export const OBExternalSwitchStatusCodeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Specifies the switch status for the account, in a coded form.'),
  ),
  v.metadata({ ref: 'OBExternalSwitchStatusCode' }),
)

export type OBExternalSwitchStatusCode = v.InferOutput<typeof OBExternalSwitchStatusCodeSchema>

export const OBAccount6Schema = v.pipe(
  v.pipe(
    v.strictObject({
      Account: v.optional(
        v.array(
          v.pipe(
            v.object({
              Identification: Identification0Schema,
              Name: v.optional(Name0Schema),
              SchemeName: OBExternalAccountIdentification4CodeSchema,
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            }),
            v.description('Provides the details to identify an account.'),
          ),
        ),
      ),
      AccountId: AccountIdSchema,
      AccountSubType: v.optional(OBExternalAccountSubType1CodeSchema),
      AccountType: v.optional(OBExternalAccountType1CodeSchema),
      Currency: v.optional(ActiveOrHistoricCurrencyCode0Schema),
      Description: v.optional(Description0Schema),
      MaturityDate: v.optional(MaturityDateSchema),
      Nickname: v.optional(NicknameSchema),
      OpeningDate: v.optional(OpeningDateSchema),
      Servicer: v.optional(OBBranchAndFinancialInstitutionIdentification50Schema),
      Status: v.optional(OBAccountStatus1CodeSchema),
      StatusUpdateDateTime: v.optional(StatusUpdateDateTimeSchema),
      SwitchStatus: v.optional(OBExternalSwitchStatusCodeSchema),
    }),
    v.description(
      'Unambiguous identification of the account to which credit and debit entries are made. The following fields are optional only for accounts that are switched:\n\n  * Data.Currency  \n  * Data.AccountType  \n  * Data.AccountSubType\n\nFor all other accounts, the fields must be populated by the ASPSP.',
    ),
  ),
  v.metadata({ ref: 'OBAccount6' }),
)

export type OBAccount6 = v.InferOutput<typeof OBAccount6Schema>

export const OBAccount6BasicSchema = v.pipe(
  v.pipe(
    v.strictObject({
      AccountId: AccountIdSchema,
      AccountSubType: OBExternalAccountSubType1CodeSchema,
      AccountType: OBExternalAccountType1CodeSchema,
      Currency: ActiveOrHistoricCurrencyCode0Schema,
      Description: v.optional(Description0Schema),
      MaturityDate: v.optional(MaturityDateSchema),
      Nickname: v.optional(NicknameSchema),
      OpeningDate: v.optional(OpeningDateSchema),
      Status: v.optional(OBAccountStatus1CodeSchema),
      StatusUpdateDateTime: v.optional(StatusUpdateDateTimeSchema),
      SwitchStatus: v.optional(OBExternalSwitchStatusCodeSchema),
    }),
    v.description(
      'Unambiguous identification of the account to which credit and debit entries are made.',
    ),
  ),
  v.metadata({ ref: 'OBAccount6Basic' }),
)

export type OBAccount6Basic = v.InferOutput<typeof OBAccount6BasicSchema>

export const OBAccount6DetailSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Account: v.array(
        v.pipe(
          v.object({
            Identification: Identification0Schema,
            Name: v.optional(Name0Schema),
            SchemeName: OBExternalAccountIdentification4CodeSchema,
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
          }),
          v.description('Provides the details to identify an account.'),
        ),
      ),
      AccountId: AccountIdSchema,
      AccountSubType: OBExternalAccountSubType1CodeSchema,
      AccountType: OBExternalAccountType1CodeSchema,
      Currency: ActiveOrHistoricCurrencyCode0Schema,
      Description: v.optional(Description0Schema),
      MaturityDate: v.optional(MaturityDateSchema),
      Nickname: v.optional(NicknameSchema),
      OpeningDate: v.optional(OpeningDateSchema),
      Servicer: v.optional(OBBranchAndFinancialInstitutionIdentification50Schema),
      Status: v.optional(OBAccountStatus1CodeSchema),
      StatusUpdateDateTime: v.optional(StatusUpdateDateTimeSchema),
      SwitchStatus: v.optional(OBExternalSwitchStatusCodeSchema),
    }),
    v.description(
      'Unambiguous identification of the account to which credit and debit entries are made.',
    ),
  ),
  v.metadata({ ref: 'OBAccount6Detail' }),
)

export type OBAccount6Detail = v.InferOutput<typeof OBAccount6DetailSchema>

export const OBActiveCurrencyAndAmountSimpleTypeSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^\d{1,13}$|^\d{1,13}\.\d{1,5}$/)),
    v.description(
      'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
    ),
  ),
  v.metadata({ ref: 'OBActiveCurrencyAndAmount_SimpleType' }),
)

export type OBActiveCurrencyAndAmountSimpleType = v.InferOutput<
  typeof OBActiveCurrencyAndAmountSimpleTypeSchema
>

export const OBActiveOrHistoricCurrencyAndAmount0Schema = v.pipe(
  v.pipe(
    v.object({
      Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
      Currency: ActiveOrHistoricCurrencyCode1Schema,
    }),
    v.description('The amount of the most recent direct debit collection.'),
  ),
  v.metadata({ ref: 'OBActiveOrHistoricCurrencyAndAmount_0' }),
)

export type OBActiveOrHistoricCurrencyAndAmount0 = v.InferOutput<
  typeof OBActiveOrHistoricCurrencyAndAmount0Schema
>

export const OBActiveOrHistoricCurrencyAndAmount1Schema = v.pipe(
  v.pipe(
    v.object({
      Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
      Currency: ActiveOrHistoricCurrencyCode1Schema,
    }),
    v.description(
      'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
    ),
  ),
  v.metadata({ ref: 'OBActiveOrHistoricCurrencyAndAmount_1' }),
)

export type OBActiveOrHistoricCurrencyAndAmount1 = v.InferOutput<
  typeof OBActiveOrHistoricCurrencyAndAmount1Schema
>

export const OBActiveOrHistoricCurrencyAndAmount10Schema = v.pipe(
  v.pipe(
    v.object({
      Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
      Currency: ActiveOrHistoricCurrencyCode1Schema,
    }),
    v.description('Transaction charges to be paid by the charge bearer.'),
  ),
  v.metadata({ ref: 'OBActiveOrHistoricCurrencyAndAmount_10' }),
)

export type OBActiveOrHistoricCurrencyAndAmount10 = v.InferOutput<
  typeof OBActiveOrHistoricCurrencyAndAmount10Schema
>

export const OBActiveOrHistoricCurrencyAndAmount11Schema = v.pipe(
  v.pipe(
    v.object({
      Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
      Currency: ActiveOrHistoricCurrencyCode1Schema,
    }),
    v.description('The amount of the last (most recent) Standing Order instruction.'),
  ),
  v.metadata({ ref: 'OBActiveOrHistoricCurrencyAndAmount_11' }),
)

export type OBActiveOrHistoricCurrencyAndAmount11 = v.InferOutput<
  typeof OBActiveOrHistoricCurrencyAndAmount11Schema
>

export const OBActiveOrHistoricCurrencyAndAmount2Schema = v.pipe(
  v.pipe(
    v.object({
      Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
      Currency: ActiveOrHistoricCurrencyCode1Schema,
    }),
    v.description('The amount of the first Standing Order'),
  ),
  v.metadata({ ref: 'OBActiveOrHistoricCurrencyAndAmount_2' }),
)

export type OBActiveOrHistoricCurrencyAndAmount2 = v.InferOutput<
  typeof OBActiveOrHistoricCurrencyAndAmount2Schema
>

export const OBActiveOrHistoricCurrencyAndAmount3Schema = v.pipe(
  v.pipe(
    v.object({
      Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
      Currency: ActiveOrHistoricCurrencyCode1Schema,
    }),
    v.description('The amount of the next Standing Order.'),
  ),
  v.metadata({ ref: 'OBActiveOrHistoricCurrencyAndAmount_3' }),
)

export type OBActiveOrHistoricCurrencyAndAmount3 = v.InferOutput<
  typeof OBActiveOrHistoricCurrencyAndAmount3Schema
>

export const OBActiveOrHistoricCurrencyAndAmount4Schema = v.pipe(
  v.pipe(
    v.object({
      Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
      Currency: ActiveOrHistoricCurrencyCode1Schema,
    }),
    v.description('The amount of the final Standing Order'),
  ),
  v.metadata({ ref: 'OBActiveOrHistoricCurrencyAndAmount_4' }),
)

export type OBActiveOrHistoricCurrencyAndAmount4 = v.InferOutput<
  typeof OBActiveOrHistoricCurrencyAndAmount4Schema
>

export const OBActiveOrHistoricCurrencyAndAmount5Schema = v.pipe(
  v.pipe(
    v.object({
      Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
      Currency: ActiveOrHistoricCurrencyCode1Schema,
    }),
    v.description('Amount of money associated with the statement benefit type.'),
  ),
  v.metadata({ ref: 'OBActiveOrHistoricCurrencyAndAmount_5' }),
)

export type OBActiveOrHistoricCurrencyAndAmount5 = v.InferOutput<
  typeof OBActiveOrHistoricCurrencyAndAmount5Schema
>

export const OBActiveOrHistoricCurrencyAndAmount6Schema = v.pipe(
  v.pipe(
    v.object({
      Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
      Currency: ActiveOrHistoricCurrencyCode1Schema,
    }),
    v.description('Amount of money associated with the statement fee type.'),
  ),
  v.metadata({ ref: 'OBActiveOrHistoricCurrencyAndAmount_6' }),
)

export type OBActiveOrHistoricCurrencyAndAmount6 = v.InferOutput<
  typeof OBActiveOrHistoricCurrencyAndAmount6Schema
>

export const OBActiveOrHistoricCurrencyAndAmount7Schema = v.pipe(
  v.pipe(
    v.object({
      Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
      Currency: ActiveOrHistoricCurrencyCode1Schema,
    }),
    v.description('Amount of money associated with the statement interest amount type.'),
  ),
  v.metadata({ ref: 'OBActiveOrHistoricCurrencyAndAmount_7' }),
)

export type OBActiveOrHistoricCurrencyAndAmount7 = v.InferOutput<
  typeof OBActiveOrHistoricCurrencyAndAmount7Schema
>

export const OBActiveOrHistoricCurrencyAndAmount8Schema = v.pipe(
  v.pipe(
    v.object({
      Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
      Currency: ActiveOrHistoricCurrencyCode1Schema,
    }),
    v.description('Amount of money associated with the amount type.'),
  ),
  v.metadata({ ref: 'OBActiveOrHistoricCurrencyAndAmount_8' }),
)

export type OBActiveOrHistoricCurrencyAndAmount8 = v.InferOutput<
  typeof OBActiveOrHistoricCurrencyAndAmount8Schema
>

export const OBActiveOrHistoricCurrencyAndAmount9Schema = v.pipe(
  v.pipe(
    v.object({
      Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
      Currency: ActiveOrHistoricCurrencyCode1Schema,
    }),
    v.description('Amount of money in the cash transaction entry.'),
  ),
  v.metadata({ ref: 'OBActiveOrHistoricCurrencyAndAmount_9' }),
)

export type OBActiveOrHistoricCurrencyAndAmount9 = v.InferOutput<
  typeof OBActiveOrHistoricCurrencyAndAmount9Schema
>

export const OBAddressTypeCodeSchema = v.pipe(
  v.pipe(
    v.picklist([
      'Business',
      'Correspondence',
      'DeliveryTo',
      'MailTo',
      'POBox',
      'Postal',
      'Residential',
      'Statement',
    ]),
    v.description('Identifies the nature of the postal address.'),
  ),
  v.metadata({ ref: 'OBAddressTypeCode' }),
)

export type OBAddressTypeCode = v.InferOutput<typeof OBAddressTypeCodeSchema>

export const OBBCAData1Schema = v.pipe(
  v.partial(
    v.strictObject({
      CreditInterest: v.pipe(
        v.strictObject({
          TierBandSet: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    CalculationMethod: v.optional(
                      v.pipe(
                        v.picklist(['Compound', 'SimpleInterest']),
                        v.description('Methods of calculating interest'),
                      ),
                    ),
                    Destination: v.pipe(
                      v.picklist(['PayAway', 'SelfCredit']),
                      v.description(
                        'Describes whether accrued interest is payable only to the BCA or to another bank account',
                      ),
                    ),
                    Notes: v.optional(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                            v.description('maxLength 2000 text'),
                          ),
                        ),
                        v.description(
                          'Optional additional notes to supplement the Tier Band Set details',
                        ),
                      ),
                    ),
                    TierBand: v.pipe(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              AER: v.pipe(
                                v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
                                v.description(
                                  'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \n\nRead more: Annual Equivalent Rate (AER) http://www.investopedia.com/terms/a/aer.asp#ixzz4gfR7IO1A',
                                ),
                              ),
                              ApplicationFrequency: v.pipe(
                                v.picklist([
                                  'Daily',
                                  'HalfYearly',
                                  'Monthly',
                                  'Other',
                                  'Quarterly',
                                  'PerStatementDate',
                                  'Weekly',
                                  'Yearly',
                                ]),
                                v.description(
                                  "How often is interest applied to the BCA for this tier/band i.e. how often the financial institution pays accumulated interest to the customer's BCA.",
                                ),
                              ),
                              BankInterestRate: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
                                  v.description('Bank Interest for the BCA product'),
                                ),
                              ),
                              BankInterestRateType: v.optional(
                                v.pipe(
                                  v.picklist(['Gross', 'Other']),
                                  v.description(
                                    'Interest rate types, other than AER, which financial institutions may use to describe the annual interest rate payable to the BCA.',
                                  ),
                                ),
                              ),
                              CalculationFrequency: v.optional(
                                v.pipe(
                                  v.picklist([
                                    'Daily',
                                    'HalfYearly',
                                    'Monthly',
                                    'Other',
                                    'Quarterly',
                                    'PerStatementDate',
                                    'Weekly',
                                    'Yearly',
                                  ]),
                                  v.description(
                                    'How often is credit interest calculated for the account.',
                                  ),
                                ),
                              ),
                              DepositInterestAppliedCoverage: v.optional(
                                v.pipe(
                                  v.picklist(['Banded', 'Tiered', 'Whole']),
                                  v.description('Amount on which Interest applied.'),
                                ),
                              ),
                              FixedVariableInterestRateType: v.pipe(
                                v.picklist(['Fixed', 'Variable']),
                                v.description('Type of interest rate, Fixed or Variable'),
                              ),
                              Identification: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                                  v.description(
                                    'Unique and unambiguous identification of a  Tier Band for a BCA.',
                                  ),
                                ),
                              ),
                              Notes: v.optional(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                                      v.description('maxLength 2000 text'),
                                    ),
                                  ),
                                  v.description(
                                    'Optional additional notes to supplement the Tier Band details',
                                  ),
                                ),
                              ),
                              OtherApplicationFrequency: v.optional(
                                v.pipe(
                                  v.strictObject({
                                    Code: v.optional(
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^\w{0,4}$/),
                                          v.minCodePoints(0),
                                          v.maxCodePoints(4),
                                        ),
                                        v.description(
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                        ),
                                      ),
                                    ),
                                    Description: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                                      v.description(
                                        'Description to describe the purpose of the code',
                                      ),
                                    ),
                                    Name: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                                      v.description('Long name associated with the code'),
                                    ),
                                  }),
                                  v.description(
                                    'Other application frequencies that are not available in the standard code list',
                                  ),
                                ),
                              ),
                              OtherBankInterestType: v.optional(
                                v.pipe(
                                  v.strictObject({
                                    Code: v.optional(
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^\w{0,4}$/),
                                          v.minCodePoints(0),
                                          v.maxCodePoints(4),
                                        ),
                                        v.description(
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                        ),
                                      ),
                                    ),
                                    Description: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                                      v.description(
                                        'Description to describe the purpose of the code',
                                      ),
                                    ),
                                    Name: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                                      v.description('Long name associated with the code'),
                                    ),
                                  }),
                                  v.description(
                                    'Other interest rate types which are not available in the standard code list',
                                  ),
                                ),
                              ),
                              OtherCalculationFrequency: v.optional(
                                v.pipe(
                                  v.strictObject({
                                    Code: v.optional(
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^\w{0,4}$/),
                                          v.minCodePoints(0),
                                          v.maxCodePoints(4),
                                        ),
                                        v.description(
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                        ),
                                      ),
                                    ),
                                    Description: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                                      v.description(
                                        'Description to describe the purpose of the code',
                                      ),
                                    ),
                                    Name: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                                      v.description('Long name associated with the code'),
                                    ),
                                  }),
                                  v.description(
                                    'Other calculation frequency which is not available in the standard code set.',
                                  ),
                                ),
                              ),
                              TierValueMaximum: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                                  v.description(
                                    'Maximum deposit value for which the credit interest tier applies.',
                                  ),
                                ),
                              ),
                              TierValueMinimum: v.pipe(
                                v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                                v.description(
                                  'Minimum deposit value for which the credit interest tier applies.',
                                ),
                              ),
                            }),
                            v.description('Tier Band Details'),
                          ),
                        ),
                        v.minLength(1),
                      ),
                      v.description('Tier Band Details'),
                    ),
                    TierBandMethod: v.pipe(
                      v.picklist(['Banded', 'Tiered', 'Whole']),
                      v.description(
                        'The methodology of how credit interest is paid/applied. It can be:-\n\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n\n3. Whole\nThe same interest rate is applied irrespective of the BCA balance',
                      ),
                    ),
                  }),
                  v.description(
                    'The group of tiers or bands for which credit interest can be applied.',
                  ),
                ),
              ),
              v.minLength(1),
            ),
            v.description('The group of tiers or bands for which credit interest can be applied.'),
          ),
        }),
        v.description('Details about the interest that may be payable to the BCA account holders'),
      ),
      OtherFeesCharges: v.pipe(
        v.array(
          v.pipe(
            v.object({
              FeeChargeCap: v.optional(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.object({
                        CappingPeriod: v.optional(
                          v.pipe(
                            v.picklist(['Day', 'Half Year', 'Month', 'Quarter', 'Week', 'Year']),
                            v.description(
                              'Period e.g. day, week, month etc. for which the fee/charge is capped',
                            ),
                          ),
                        ),
                        FeeCapAmount: v.optional(
                          v.pipe(
                            v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                            v.description(
                              'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                            ),
                          ),
                        ),
                        FeeCapOccurrence: v.optional(
                          v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                            ),
                          ),
                        ),
                        FeeType: v.pipe(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.picklist([
                                  'Other',
                                  'ServiceCAccountFee',
                                  'ServiceCAccountFeeMonthly',
                                  'ServiceCAccountFeeQuarterly',
                                  'ServiceCFixedTariff',
                                  'ServiceCBusiDepAccBreakage',
                                  'ServiceCMinimumMonthlyFee',
                                  'ServiceCOther',
                                ]),
                                v.description('Fee/charge type which is being capped'),
                              ),
                            ),
                            v.minLength(1),
                          ),
                          v.description('Fee/charge type which is being capped'),
                        ),
                        MinMaxType: v.pipe(
                          v.picklist(['Minimum', 'Maximum']),
                          v.description('Min Max type'),
                        ),
                        Notes: v.optional(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                                v.description('maxLength 2000 text'),
                              ),
                            ),
                            v.description('Free text for adding  extra details for fee charge cap'),
                          ),
                        ),
                        OtherFeeType: v.optional(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.object({
                                  Code: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^\w{0,4}$/),
                                        v.minCodePoints(0),
                                        v.maxCodePoints(4),
                                      ),
                                      v.description(
                                        'The four letter Mnemonic used within an XML file to identify a code',
                                      ),
                                    ),
                                  ),
                                  Description: v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                                    v.description(
                                      'Description to describe the purpose of the code',
                                    ),
                                  ),
                                  Name: v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                                    v.description('Long name associated with the code'),
                                  ),
                                }),
                                v.description(
                                  'Other fee type code which is not available in the standard code set',
                                ),
                              ),
                            ),
                            v.description(
                              'Other fee type code which is not available in the standard code set',
                            ),
                          ),
                        ),
                      }),
                      v.description(
                        'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                      ),
                    ),
                  ),
                  v.description(
                    'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                  ),
                ),
              ),
              FeeChargeDetail: v.pipe(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.object({
                        ApplicationFrequency: v.pipe(
                          v.picklist([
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
                          ]),
                          v.description('How frequently the fee/charge is applied to the account'),
                        ),
                        CalculationFrequency: v.optional(
                          v.pipe(
                            v.picklist([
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
                            ]),
                            v.description('How frequently the fee/charge is calculated'),
                          ),
                        ),
                        FeeAmount: v.optional(
                          v.pipe(
                            v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                            v.description(
                              'Fee Amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                            ),
                          ),
                        ),
                        FeeApplicableRange: v.optional(
                          v.pipe(
                            v.partial(
                              v.strictObject({
                                MaximumAmount: v.pipe(
                                  v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                                  v.description(
                                    'Maximum Amount on which fee is applicable (where it is expressed as an amount)',
                                  ),
                                ),
                                MaximumRate: v.pipe(
                                  v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
                                  v.description(
                                    'Maximum rate on which fee/charge is applicable(where it is expressed as an rate)',
                                  ),
                                ),
                                MinimumAmount: v.pipe(
                                  v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                                  v.description(
                                    'Minimum Amount on which fee/charge is applicable (where it is expressed as an amount)',
                                  ),
                                ),
                                MinimumRate: v.pipe(
                                  v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
                                  v.description(
                                    'Minimum rate on which fee/charge is applicable(where it is expressed as an rate)',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'Range or amounts or rates for which the fee/charge applies',
                            ),
                          ),
                        ),
                        FeeCategory: v.pipe(
                          v.picklist(['Other', 'Servicing']),
                          v.description(
                            'Categorisation of fees and charges into standard categories.',
                          ),
                        ),
                        FeeChargeCap: v.optional(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.object({
                                  CappingPeriod: v.optional(
                                    v.pipe(
                                      v.picklist([
                                        'Day',
                                        'Half Year',
                                        'Month',
                                        'Quarter',
                                        'Week',
                                        'Year',
                                      ]),
                                      v.description(
                                        'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                      ),
                                    ),
                                  ),
                                  FeeCapAmount: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                      ),
                                      v.description(
                                        'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                                      ),
                                    ),
                                  ),
                                  FeeCapOccurrence: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.minValue(-3.4028234663852886e38),
                                        v.maxValue(3.4028234663852886e38),
                                      ),
                                      v.description(
                                        'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                      ),
                                    ),
                                  ),
                                  FeeType: v.pipe(
                                    v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.picklist([
                                            'Other',
                                            'ServiceCAccountFee',
                                            'ServiceCAccountFeeMonthly',
                                            'ServiceCAccountFeeQuarterly',
                                            'ServiceCFixedTariff',
                                            'ServiceCBusiDepAccBreakage',
                                            'ServiceCMinimumMonthlyFee',
                                            'ServiceCOther',
                                          ]),
                                          v.description('Fee/charge type which is being capped'),
                                        ),
                                      ),
                                      v.minLength(1),
                                    ),
                                    v.description('Fee/charge type which is being capped'),
                                  ),
                                  MinMaxType: v.pipe(
                                    v.picklist(['Minimum', 'Maximum']),
                                    v.description('Min Max type'),
                                  ),
                                  Notes: v.optional(
                                    v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.minCodePoints(1),
                                            v.maxCodePoints(2000),
                                          ),
                                          v.description('maxLength 2000 text'),
                                        ),
                                      ),
                                      v.description(
                                        'Free text for adding  extra details for fee charge cap',
                                      ),
                                    ),
                                  ),
                                  OtherFeeType: v.optional(
                                    v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.object({
                                            Code: v.optional(
                                              v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.regex(/^\w{0,4}$/),
                                                  v.minCodePoints(0),
                                                  v.maxCodePoints(4),
                                                ),
                                                v.description(
                                                  'The four letter Mnemonic used within an XML file to identify a code',
                                                ),
                                              ),
                                            ),
                                            Description: v.pipe(
                                              v.pipe(
                                                v.string(),
                                                v.minCodePoints(1),
                                                v.maxCodePoints(350),
                                              ),
                                              v.description(
                                                'Description to describe the purpose of the code',
                                              ),
                                            ),
                                            Name: v.pipe(
                                              v.pipe(
                                                v.string(),
                                                v.minCodePoints(1),
                                                v.maxCodePoints(70),
                                              ),
                                              v.description('Long name associated with the code'),
                                            ),
                                          }),
                                          v.description(
                                            'Other fee type code which is not available in the standard code set',
                                          ),
                                        ),
                                      ),
                                      v.description(
                                        'Other fee type code which is not available in the standard code set',
                                      ),
                                    ),
                                  ),
                                }),
                                v.description(
                                  'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                                ),
                              ),
                            ),
                            v.description(
                              'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                            ),
                          ),
                        ),
                        FeeRate: v.optional(
                          v.pipe(
                            v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
                            v.description(
                              'Rate charged for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                            ),
                          ),
                        ),
                        FeeRateType: v.optional(
                          v.pipe(
                            v.picklist(['Gross', 'Other']),
                            v.description(
                              'Rate type for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                            ),
                          ),
                        ),
                        FeeType: v.pipe(
                          v.picklist([
                            'Other',
                            'ServiceCAccountFee',
                            'ServiceCAccountFeeMonthly',
                            'ServiceCAccountFeeQuarterly',
                            'ServiceCFixedTariff',
                            'ServiceCBusiDepAccBreakage',
                            'ServiceCMinimumMonthlyFee',
                            'ServiceCOther',
                          ]),
                          v.description('Fee/Charge Type'),
                        ),
                        NegotiableIndicator: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Fee/charge which is usually negotiable rather than a fixed amount',
                            ),
                          ),
                        ),
                        Notes: v.optional(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                                v.description('maxLength 2000 text'),
                              ),
                            ),
                            v.description(
                              'Optional additional notes to supplement the fee/charge details.',
                            ),
                          ),
                        ),
                        OtherApplicationFrequency: v.optional(
                          v.pipe(
                            v.strictObject({
                              Code: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^\w{0,4}$/),
                                    v.minCodePoints(0),
                                    v.maxCodePoints(4),
                                  ),
                                  v.description(
                                    'The four letter Mnemonic used within an XML file to identify a code',
                                  ),
                                ),
                              ),
                              Description: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                                v.description('Description to describe the purpose of the code'),
                              ),
                              Name: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                                v.description('Long name associated with the code'),
                              ),
                            }),
                            v.description(
                              'Other application frequencies not covered in the standard code list',
                            ),
                          ),
                        ),
                        OtherCalculationFrequency: v.optional(
                          v.pipe(
                            v.strictObject({
                              Code: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^\w{0,4}$/),
                                    v.minCodePoints(0),
                                    v.maxCodePoints(4),
                                  ),
                                  v.description(
                                    'The four letter Mnemonic used within an XML file to identify a code',
                                  ),
                                ),
                              ),
                              Description: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                                v.description('Description to describe the purpose of the code'),
                              ),
                              Name: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                                v.description('Long name associated with the code'),
                              ),
                            }),
                            v.description(
                              'Other calculation frequency which is not available in standard code set.',
                            ),
                          ),
                        ),
                        OtherFeeCategoryType: v.optional(
                          v.strictObject({
                            Code: v.optional(
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^\w{0,4}$/),
                                  v.minCodePoints(0),
                                  v.maxCodePoints(4),
                                ),
                                v.description(
                                  'The four letter Mnemonic used within an XML file to identify a code',
                                ),
                              ),
                            ),
                            Description: v.pipe(
                              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                              v.description('Description to describe the purpose of the code'),
                            ),
                            Name: v.pipe(
                              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                              v.description('Long name associated with the code'),
                            ),
                          }),
                        ),
                        OtherFeeRateType: v.optional(
                          v.pipe(
                            v.strictObject({
                              Code: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^\w{0,4}$/),
                                    v.minCodePoints(0),
                                    v.maxCodePoints(4),
                                  ),
                                  v.description(
                                    'The four letter Mnemonic used within an XML file to identify a code',
                                  ),
                                ),
                              ),
                              Description: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                                v.description('Description to describe the purpose of the code'),
                              ),
                              Name: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                                v.description('Long name associated with the code'),
                              ),
                            }),
                            v.description(
                              'Other fee rate type which is not available in the standard code set',
                            ),
                          ),
                        ),
                        OtherFeeType: v.optional(
                          v.pipe(
                            v.strictObject({
                              Code: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^\w{0,4}$/),
                                    v.minCodePoints(0),
                                    v.maxCodePoints(4),
                                  ),
                                  v.description(
                                    'The four letter Mnemonic used within an XML file to identify a code',
                                  ),
                                ),
                              ),
                              Description: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                                v.description('Description to describe the purpose of the code'),
                              ),
                              FeeCategory: v.pipe(
                                v.picklist(['Other', 'Servicing']),
                                v.description(
                                  'Categorisation of fees and charges into standard categories.',
                                ),
                              ),
                              Name: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                                v.description('Long name associated with the code'),
                              ),
                            }),
                            v.description(
                              'Other Fee/charge type which is not available in the standard code set',
                            ),
                          ),
                        ),
                      }),
                      v.description('Other fees/charges details'),
                    ),
                  ),
                  v.minLength(1),
                ),
                v.description('Other fees/charges details'),
              ),
              OtherTariffType: v.optional(
                v.pipe(
                  v.strictObject({
                    Code: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^\w{0,4}$/),
                          v.minCodePoints(0),
                          v.maxCodePoints(4),
                        ),
                        v.description(
                          'The four letter Mnemonic used within an XML file to identify a code',
                        ),
                      ),
                    ),
                    Description: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                      v.description('Description to describe the purpose of the code'),
                    ),
                    Name: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                      v.description('Long name associated with the code'),
                    ),
                  }),
                  v.description('Other tariff type which is not in the standard list.'),
                ),
              ),
              TariffName: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description('Name of the tariff'),
                ),
              ),
              TariffType: v.optional(
                v.pipe(
                  v.picklist(['Electronic', 'Mixed', 'Other']),
                  v.description('TariffType which defines the fee and charges.'),
                ),
              ),
            }),
            v.description(
              'Contains details of fees and charges which are not associated with either Overdraft or features/benefits',
            ),
          ),
        ),
        v.description(
          'Contains details of fees and charges which are not associated with either Overdraft or features/benefits',
        ),
      ),
      Overdraft: v.pipe(
        v.strictObject({
          Notes: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                  v.description('maxLength 2000 text'),
                ),
              ),
              v.description('Associated Notes about the overdraft rates'),
            ),
          ),
          OverdraftTierBandSet: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    AuthorisedIndicator: v.optional(
                      v.pipe(
                        v.boolean(),
                        v.description(
                          'Indicates if the Overdraft is authorised (Y) or unauthorised (N)',
                        ),
                      ),
                    ),
                    BufferAmount: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                        v.description(
                          'When a customer exceeds their credit limit, a financial institution will not charge the customer unauthorised overdraft charges if they do not exceed by more than the buffer amount. Note: Authorised overdraft charges may still apply.',
                        ),
                      ),
                    ),
                    Identification: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                        v.description(
                          'Unique and unambiguous identification of a  Tier Band for a overdraft product.',
                        ),
                      ),
                    ),
                    Notes: v.optional(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                            v.description('maxLength 2000 text'),
                          ),
                        ),
                        v.description(
                          'Optional additional notes to supplement the overdraft Tier Band Set details',
                        ),
                      ),
                    ),
                    OverdraftFeesCharges: v.optional(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              OverdraftFeeChargeCap: v.optional(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.object({
                                        CappingPeriod: v.optional(
                                          v.pipe(
                                            v.picklist([
                                              'Day',
                                              'Half Year',
                                              'Month',
                                              'Quarter',
                                              'Week',
                                              'Year',
                                            ]),
                                            v.description(
                                              'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                            ),
                                          ),
                                        ),
                                        FeeCapAmount: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                            ),
                                            v.description('Cap amount charged for a fee/charge'),
                                          ),
                                        ),
                                        FeeCapOccurrence: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.minValue(-3.4028234663852886e38),
                                              v.maxValue(3.4028234663852886e38),
                                            ),
                                            v.description(
                                              'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                            ),
                                          ),
                                        ),
                                        FeeType: v.pipe(
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.picklist([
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
                                                ]),
                                                v.description('Overdraft fee type'),
                                              ),
                                            ),
                                            v.minLength(1),
                                          ),
                                          v.description('Fee/charge type which is being capped'),
                                        ),
                                        MinMaxType: v.pipe(
                                          v.picklist(['Minimum', 'Maximum']),
                                          v.description('Min Max type'),
                                        ),
                                        Notes: v.optional(
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(2000),
                                                ),
                                                v.description('maxLength 2000 text'),
                                              ),
                                            ),
                                            v.description(
                                              'Notes related to Overdraft fee charge cap',
                                            ),
                                          ),
                                        ),
                                        OtherFeeType: v.optional(
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.object({
                                                  Code: v.optional(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(/^\w{0,4}$/),
                                                        v.minCodePoints(0),
                                                        v.maxCodePoints(4),
                                                      ),
                                                      v.description(
                                                        'The four letter Mnemonic used within an XML file to identify a code',
                                                      ),
                                                    ),
                                                  ),
                                                  Description: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.minCodePoints(1),
                                                      v.maxCodePoints(350),
                                                    ),
                                                    v.description(
                                                      'Description to describe the purpose of the code',
                                                    ),
                                                  ),
                                                  Name: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.minCodePoints(1),
                                                      v.maxCodePoints(70),
                                                    ),
                                                    v.description(
                                                      'Long name associated with the code',
                                                    ),
                                                  ),
                                                }),
                                                v.description(
                                                  'Other fee type code which is not available in the standard code set',
                                                ),
                                              ),
                                            ),
                                            v.description(
                                              'Other fee type code which is not available in the standard code set',
                                            ),
                                          ),
                                        ),
                                      }),
                                      v.description(
                                        'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                      ),
                                    ),
                                  ),
                                  v.description(
                                    'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                  ),
                                ),
                              ),
                              OverdraftFeeChargeDetail: v.pipe(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.object({
                                        ApplicationFrequency: v.pipe(
                                          v.picklist([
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
                                          ]),
                                          v.description(
                                            'Frequency at which the overdraft charge is applied to the account',
                                          ),
                                        ),
                                        CalculationFrequency: v.optional(
                                          v.pipe(
                                            v.picklist([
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
                                            ]),
                                            v.description(
                                              'How often is the overdraft fee/charge calculated for the account.',
                                            ),
                                          ),
                                        ),
                                        FeeAmount: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                            ),
                                            v.description(
                                              'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                                            ),
                                          ),
                                        ),
                                        FeeRate: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                                            ),
                                            v.description(
                                              'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                            ),
                                          ),
                                        ),
                                        FeeRateType: v.optional(
                                          v.pipe(
                                            v.picklist(['Gross', 'Other']),
                                            v.description(
                                              'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                            ),
                                          ),
                                        ),
                                        FeeType: v.pipe(
                                          v.picklist([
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
                                          ]),
                                          v.description('Overdraft fee type'),
                                        ),
                                        IncrementalBorrowingAmount: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                            ),
                                            v.description(
                                              'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                                            ),
                                          ),
                                        ),
                                        NegotiableIndicator: v.optional(
                                          v.pipe(
                                            v.boolean(),
                                            v.description(
                                              'Indicates whether fee and charges are negotiable',
                                            ),
                                          ),
                                        ),
                                        Notes: v.optional(
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(2000),
                                                ),
                                                v.description('maxLength 2000 text'),
                                              ),
                                            ),
                                            v.description(
                                              'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                            ),
                                          ),
                                        ),
                                        OtherApplicationFrequency: v.optional(
                                          v.pipe(
                                            v.strictObject({
                                              Code: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^\w{0,4}$/),
                                                    v.minCodePoints(0),
                                                    v.maxCodePoints(4),
                                                  ),
                                                  v.description(
                                                    'The four letter Mnemonic used within an XML file to identify a code',
                                                  ),
                                                ),
                                              ),
                                              Description: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(350),
                                                ),
                                                v.description(
                                                  'Description to describe the purpose of the code',
                                                ),
                                              ),
                                              Name: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(70),
                                                ),
                                                v.description('Long name associated with the code'),
                                              ),
                                            }),
                                            v.description(
                                              'Other application frequencies that are not available in the standard code list',
                                            ),
                                          ),
                                        ),
                                        OtherCalculationFrequency: v.optional(
                                          v.pipe(
                                            v.strictObject({
                                              Code: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^\w{0,4}$/),
                                                    v.minCodePoints(0),
                                                    v.maxCodePoints(4),
                                                  ),
                                                  v.description(
                                                    'The four letter Mnemonic used within an XML file to identify a code',
                                                  ),
                                                ),
                                              ),
                                              Description: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(350),
                                                ),
                                                v.description(
                                                  'Description to describe the purpose of the code',
                                                ),
                                              ),
                                              Name: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(70),
                                                ),
                                                v.description('Long name associated with the code'),
                                              ),
                                            }),
                                            v.description(
                                              'Other calculation frequency which is not available in the standard code set.',
                                            ),
                                          ),
                                        ),
                                        OtherFeeRateType: v.optional(
                                          v.pipe(
                                            v.strictObject({
                                              Code: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^\w{0,4}$/),
                                                    v.minCodePoints(0),
                                                    v.maxCodePoints(4),
                                                  ),
                                                  v.description(
                                                    'The four letter Mnemonic used within an XML file to identify a code',
                                                  ),
                                                ),
                                              ),
                                              Description: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(350),
                                                ),
                                                v.description(
                                                  'Description to describe the purpose of the code',
                                                ),
                                              ),
                                              Name: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(70),
                                                ),
                                                v.description('Long name associated with the code'),
                                              ),
                                            }),
                                            v.description(
                                              'Other fee rate type code which is not available in the standard code set',
                                            ),
                                          ),
                                        ),
                                        OtherFeeType: v.optional(
                                          v.pipe(
                                            v.strictObject({
                                              Code: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^\w{0,4}$/),
                                                    v.minCodePoints(0),
                                                    v.maxCodePoints(4),
                                                  ),
                                                  v.description(
                                                    'The four letter Mnemonic used within an XML file to identify a code',
                                                  ),
                                                ),
                                              ),
                                              Description: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(350),
                                                ),
                                                v.description(
                                                  'Description to describe the purpose of the code',
                                                ),
                                              ),
                                              Name: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(70),
                                                ),
                                                v.description('Long name associated with the code'),
                                              ),
                                            }),
                                            v.description(
                                              'Other Fee type which is not available in the standard code set',
                                            ),
                                          ),
                                        ),
                                        OverdraftControlIndicator: v.optional(
                                          v.pipe(
                                            v.boolean(),
                                            v.description(
                                              "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                            ),
                                          ),
                                        ),
                                        OverdraftFeeChargeCap: v.optional(
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.object({
                                                  CappingPeriod: v.optional(
                                                    v.pipe(
                                                      v.picklist([
                                                        'Day',
                                                        'Half Year',
                                                        'Month',
                                                        'Quarter',
                                                        'Week',
                                                        'Year',
                                                      ]),
                                                      v.description(
                                                        'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                                      ),
                                                    ),
                                                  ),
                                                  FeeCapAmount: v.optional(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(
                                                          /^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/,
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Cap amount charged for a fee/charge',
                                                      ),
                                                    ),
                                                  ),
                                                  FeeCapOccurrence: v.optional(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.number(),
                                                        v.minValue(-3.4028234663852886e38),
                                                        v.maxValue(3.4028234663852886e38),
                                                      ),
                                                      v.description(
                                                        'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                                      ),
                                                    ),
                                                  ),
                                                  FeeType: v.pipe(
                                                    v.pipe(
                                                      v.array(
                                                        v.pipe(
                                                          v.picklist([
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
                                                          ]),
                                                          v.description('Overdraft fee type'),
                                                        ),
                                                      ),
                                                      v.minLength(1),
                                                    ),
                                                    v.description(
                                                      'Fee/charge type which is being capped',
                                                    ),
                                                  ),
                                                  MinMaxType: v.pipe(
                                                    v.picklist(['Minimum', 'Maximum']),
                                                    v.description('Min Max type'),
                                                  ),
                                                  Notes: v.optional(
                                                    v.pipe(
                                                      v.array(
                                                        v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(2000),
                                                          ),
                                                          v.description('maxLength 2000 text'),
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Notes related to Overdraft fee charge cap',
                                                      ),
                                                    ),
                                                  ),
                                                  OtherFeeType: v.optional(
                                                    v.pipe(
                                                      v.array(
                                                        v.pipe(
                                                          v.object({
                                                            Code: v.optional(
                                                              v.pipe(
                                                                v.pipe(
                                                                  v.string(),
                                                                  v.regex(/^\w{0,4}$/),
                                                                  v.minCodePoints(0),
                                                                  v.maxCodePoints(4),
                                                                ),
                                                                v.description(
                                                                  'The four letter Mnemonic used within an XML file to identify a code',
                                                                ),
                                                              ),
                                                            ),
                                                            Description: v.pipe(
                                                              v.pipe(
                                                                v.string(),
                                                                v.minCodePoints(1),
                                                                v.maxCodePoints(350),
                                                              ),
                                                              v.description(
                                                                'Description to describe the purpose of the code',
                                                              ),
                                                            ),
                                                            Name: v.pipe(
                                                              v.pipe(
                                                                v.string(),
                                                                v.minCodePoints(1),
                                                                v.maxCodePoints(70),
                                                              ),
                                                              v.description(
                                                                'Long name associated with the code',
                                                              ),
                                                            ),
                                                          }),
                                                          v.description(
                                                            'Other fee type code which is not available in the standard code set',
                                                          ),
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Other fee type code which is not available in the standard code set',
                                                      ),
                                                    ),
                                                  ),
                                                }),
                                                v.description(
                                                  'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                                ),
                                              ),
                                            ),
                                            v.description(
                                              'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                            ),
                                          ),
                                        ),
                                      }),
                                      v.description('Details about the fees/charges'),
                                    ),
                                  ),
                                  v.minLength(1),
                                ),
                                v.description('Details about the fees/charges'),
                              ),
                            }),
                            v.description('Overdraft fees and charges details'),
                          ),
                        ),
                        v.description('Overdraft fees and charges details'),
                      ),
                    ),
                    OverdraftTierBand: v.pipe(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              AgreementLengthMax: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.minValue(-3.4028234663852886e38),
                                    v.maxValue(3.4028234663852886e38),
                                  ),
                                  v.description(
                                    'Specifies the maximum length of a band for a fixed overdraft agreement',
                                  ),
                                ),
                              ),
                              AgreementLengthMin: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.minValue(-3.4028234663852886e38),
                                    v.maxValue(3.4028234663852886e38),
                                  ),
                                  v.description(
                                    'Specifies the minimum length of a band for a fixed overdraft agreement',
                                  ),
                                ),
                              ),
                              AgreementPeriod: v.optional(
                                v.pipe(
                                  v.picklist([
                                    'Day',
                                    'Half Year',
                                    'Month',
                                    'Quarter',
                                    'Week',
                                    'Year',
                                  ]),
                                  v.description(
                                    'Specifies the period of a fixed length overdraft agreement',
                                  ),
                                ),
                              ),
                              BankGuaranteedIndicator: v.optional(
                                v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                  ),
                                ),
                              ),
                              EAR: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
                                  v.description(
                                    'EAR means Effective Annual Rate and/or Equivalent Annual Rate (frequently\nused interchangeably), being the actual annual interest rate of an Overdraft.',
                                  ),
                                ),
                              ),
                              Identification: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                                  v.description(
                                    'Unique and unambiguous identification of a  Tier Band for a overdraft.',
                                  ),
                                ),
                              ),
                              Notes: v.optional(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                                      v.description('maxLength 2000 text'),
                                    ),
                                  ),
                                  v.description(
                                    'Optional additional notes to supplement the Tier/band details',
                                  ),
                                ),
                              ),
                              OverdraftFeesCharges: v.optional(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.object({
                                        OverdraftFeeChargeCap: v.optional(
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.object({
                                                  CappingPeriod: v.optional(
                                                    v.pipe(
                                                      v.picklist([
                                                        'Day',
                                                        'Half Year',
                                                        'Month',
                                                        'Quarter',
                                                        'Week',
                                                        'Year',
                                                      ]),
                                                      v.description(
                                                        'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                                      ),
                                                    ),
                                                  ),
                                                  FeeCapAmount: v.optional(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(
                                                          /^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/,
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Cap amount charged for a fee/charge',
                                                      ),
                                                    ),
                                                  ),
                                                  FeeCapOccurrence: v.optional(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.number(),
                                                        v.minValue(-3.4028234663852886e38),
                                                        v.maxValue(3.4028234663852886e38),
                                                      ),
                                                      v.description(
                                                        'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                                      ),
                                                    ),
                                                  ),
                                                  FeeType: v.pipe(
                                                    v.pipe(
                                                      v.array(
                                                        v.pipe(
                                                          v.picklist([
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
                                                          ]),
                                                          v.description('Overdraft fee type'),
                                                        ),
                                                      ),
                                                      v.minLength(1),
                                                    ),
                                                    v.description(
                                                      'Fee/charge type which is being capped',
                                                    ),
                                                  ),
                                                  MinMaxType: v.pipe(
                                                    v.picklist(['Minimum', 'Maximum']),
                                                    v.description('Min Max type'),
                                                  ),
                                                  Notes: v.optional(
                                                    v.pipe(
                                                      v.array(
                                                        v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(2000),
                                                          ),
                                                          v.description('maxLength 2000 text'),
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Notes related to Overdraft fee charge cap',
                                                      ),
                                                    ),
                                                  ),
                                                  OtherFeeType: v.optional(
                                                    v.pipe(
                                                      v.array(
                                                        v.pipe(
                                                          v.object({
                                                            Code: v.optional(
                                                              v.pipe(
                                                                v.pipe(
                                                                  v.string(),
                                                                  v.regex(/^\w{0,4}$/),
                                                                  v.minCodePoints(0),
                                                                  v.maxCodePoints(4),
                                                                ),
                                                                v.description(
                                                                  'The four letter Mnemonic used within an XML file to identify a code',
                                                                ),
                                                              ),
                                                            ),
                                                            Description: v.pipe(
                                                              v.pipe(
                                                                v.string(),
                                                                v.minCodePoints(1),
                                                                v.maxCodePoints(350),
                                                              ),
                                                              v.description(
                                                                'Description to describe the purpose of the code',
                                                              ),
                                                            ),
                                                            Name: v.pipe(
                                                              v.pipe(
                                                                v.string(),
                                                                v.minCodePoints(1),
                                                                v.maxCodePoints(70),
                                                              ),
                                                              v.description(
                                                                'Long name associated with the code',
                                                              ),
                                                            ),
                                                          }),
                                                          v.description(
                                                            'Other fee type code which is not available in the standard code set',
                                                          ),
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Other fee type code which is not available in the standard code set',
                                                      ),
                                                    ),
                                                  ),
                                                }),
                                                v.description(
                                                  'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                                ),
                                              ),
                                            ),
                                            v.description(
                                              'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                            ),
                                          ),
                                        ),
                                        OverdraftFeeChargeDetail: v.pipe(
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.object({
                                                  ApplicationFrequency: v.pipe(
                                                    v.picklist([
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
                                                    ]),
                                                    v.description(
                                                      'Frequency at which the overdraft charge is applied to the account',
                                                    ),
                                                  ),
                                                  CalculationFrequency: v.optional(
                                                    v.pipe(
                                                      v.picklist([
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
                                                      ]),
                                                      v.description(
                                                        'How often is the overdraft fee/charge calculated for the account.',
                                                      ),
                                                    ),
                                                  ),
                                                  FeeAmount: v.optional(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(
                                                          /^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/,
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                                                      ),
                                                    ),
                                                  ),
                                                  FeeRate: v.optional(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                                                      ),
                                                      v.description(
                                                        'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                                      ),
                                                    ),
                                                  ),
                                                  FeeRateType: v.optional(
                                                    v.pipe(
                                                      v.picklist(['Gross', 'Other']),
                                                      v.description(
                                                        'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                                      ),
                                                    ),
                                                  ),
                                                  FeeType: v.pipe(
                                                    v.picklist([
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
                                                    ]),
                                                    v.description('Overdraft fee type'),
                                                  ),
                                                  IncrementalBorrowingAmount: v.optional(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(
                                                          /^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/,
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                                                      ),
                                                    ),
                                                  ),
                                                  NegotiableIndicator: v.optional(
                                                    v.pipe(
                                                      v.boolean(),
                                                      v.description(
                                                        'Indicates whether fee and charges are negotiable',
                                                      ),
                                                    ),
                                                  ),
                                                  Notes: v.optional(
                                                    v.pipe(
                                                      v.array(
                                                        v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(2000),
                                                          ),
                                                          v.description('maxLength 2000 text'),
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                                      ),
                                                    ),
                                                  ),
                                                  OtherApplicationFrequency: v.optional(
                                                    v.pipe(
                                                      v.strictObject({
                                                        Code: v.optional(
                                                          v.pipe(
                                                            v.pipe(
                                                              v.string(),
                                                              v.regex(/^\w{0,4}$/),
                                                              v.minCodePoints(0),
                                                              v.maxCodePoints(4),
                                                            ),
                                                            v.description(
                                                              'The four letter Mnemonic used within an XML file to identify a code',
                                                            ),
                                                          ),
                                                        ),
                                                        Description: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(350),
                                                          ),
                                                          v.description(
                                                            'Description to describe the purpose of the code',
                                                          ),
                                                        ),
                                                        Name: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(70),
                                                          ),
                                                          v.description(
                                                            'Long name associated with the code',
                                                          ),
                                                        ),
                                                      }),
                                                      v.description(
                                                        'Other application frequencies that are not available in the standard code list',
                                                      ),
                                                    ),
                                                  ),
                                                  OtherCalculationFrequency: v.optional(
                                                    v.pipe(
                                                      v.strictObject({
                                                        Code: v.optional(
                                                          v.pipe(
                                                            v.pipe(
                                                              v.string(),
                                                              v.regex(/^\w{0,4}$/),
                                                              v.minCodePoints(0),
                                                              v.maxCodePoints(4),
                                                            ),
                                                            v.description(
                                                              'The four letter Mnemonic used within an XML file to identify a code',
                                                            ),
                                                          ),
                                                        ),
                                                        Description: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(350),
                                                          ),
                                                          v.description(
                                                            'Description to describe the purpose of the code',
                                                          ),
                                                        ),
                                                        Name: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(70),
                                                          ),
                                                          v.description(
                                                            'Long name associated with the code',
                                                          ),
                                                        ),
                                                      }),
                                                      v.description(
                                                        'Other calculation frequency which is not available in the standard code set.',
                                                      ),
                                                    ),
                                                  ),
                                                  OtherFeeRateType: v.optional(
                                                    v.pipe(
                                                      v.strictObject({
                                                        Code: v.optional(
                                                          v.pipe(
                                                            v.pipe(
                                                              v.string(),
                                                              v.regex(/^\w{0,4}$/),
                                                              v.minCodePoints(0),
                                                              v.maxCodePoints(4),
                                                            ),
                                                            v.description(
                                                              'The four letter Mnemonic used within an XML file to identify a code',
                                                            ),
                                                          ),
                                                        ),
                                                        Description: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(350),
                                                          ),
                                                          v.description(
                                                            'Description to describe the purpose of the code',
                                                          ),
                                                        ),
                                                        Name: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(70),
                                                          ),
                                                          v.description(
                                                            'Long name associated with the code',
                                                          ),
                                                        ),
                                                      }),
                                                      v.description(
                                                        'Other fee rate type code which is not available in the standard code set',
                                                      ),
                                                    ),
                                                  ),
                                                  OtherFeeType: v.optional(
                                                    v.pipe(
                                                      v.strictObject({
                                                        Code: v.optional(
                                                          v.pipe(
                                                            v.pipe(
                                                              v.string(),
                                                              v.regex(/^\w{0,4}$/),
                                                              v.minCodePoints(0),
                                                              v.maxCodePoints(4),
                                                            ),
                                                            v.description(
                                                              'The four letter Mnemonic used within an XML file to identify a code',
                                                            ),
                                                          ),
                                                        ),
                                                        Description: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(350),
                                                          ),
                                                          v.description(
                                                            'Description to describe the purpose of the code',
                                                          ),
                                                        ),
                                                        Name: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(70),
                                                          ),
                                                          v.description(
                                                            'Long name associated with the code',
                                                          ),
                                                        ),
                                                      }),
                                                      v.description(
                                                        'Other Fee type which is not available in the standard code set',
                                                      ),
                                                    ),
                                                  ),
                                                  OverdraftControlIndicator: v.optional(
                                                    v.pipe(
                                                      v.boolean(),
                                                      v.description(
                                                        "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                                      ),
                                                    ),
                                                  ),
                                                  OverdraftFeeChargeCap: v.optional(
                                                    v.pipe(
                                                      v.array(
                                                        v.pipe(
                                                          v.object({
                                                            CappingPeriod: v.optional(
                                                              v.pipe(
                                                                v.picklist([
                                                                  'Day',
                                                                  'Half Year',
                                                                  'Month',
                                                                  'Quarter',
                                                                  'Week',
                                                                  'Year',
                                                                ]),
                                                                v.description(
                                                                  'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                                                ),
                                                              ),
                                                            ),
                                                            FeeCapAmount: v.optional(
                                                              v.pipe(
                                                                v.pipe(
                                                                  v.string(),
                                                                  v.regex(
                                                                    /^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/,
                                                                  ),
                                                                ),
                                                                v.description(
                                                                  'Cap amount charged for a fee/charge',
                                                                ),
                                                              ),
                                                            ),
                                                            FeeCapOccurrence: v.optional(
                                                              v.pipe(
                                                                v.pipe(
                                                                  v.number(),
                                                                  v.minValue(
                                                                    -3.4028234663852886e38,
                                                                  ),
                                                                  v.maxValue(3.4028234663852886e38),
                                                                ),
                                                                v.description(
                                                                  'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                                                ),
                                                              ),
                                                            ),
                                                            FeeType: v.pipe(
                                                              v.pipe(
                                                                v.array(
                                                                  v.pipe(
                                                                    v.picklist([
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
                                                                    ]),
                                                                    v.description(
                                                                      'Overdraft fee type',
                                                                    ),
                                                                  ),
                                                                ),
                                                                v.minLength(1),
                                                              ),
                                                              v.description(
                                                                'Fee/charge type which is being capped',
                                                              ),
                                                            ),
                                                            MinMaxType: v.pipe(
                                                              v.picklist(['Minimum', 'Maximum']),
                                                              v.description('Min Max type'),
                                                            ),
                                                            Notes: v.optional(
                                                              v.pipe(
                                                                v.array(
                                                                  v.pipe(
                                                                    v.pipe(
                                                                      v.string(),
                                                                      v.minCodePoints(1),
                                                                      v.maxCodePoints(2000),
                                                                    ),
                                                                    v.description(
                                                                      'maxLength 2000 text',
                                                                    ),
                                                                  ),
                                                                ),
                                                                v.description(
                                                                  'Notes related to Overdraft fee charge cap',
                                                                ),
                                                              ),
                                                            ),
                                                            OtherFeeType: v.optional(
                                                              v.pipe(
                                                                v.array(
                                                                  v.pipe(
                                                                    v.object({
                                                                      Code: v.optional(
                                                                        v.pipe(
                                                                          v.pipe(
                                                                            v.string(),
                                                                            v.regex(/^\w{0,4}$/),
                                                                            v.minCodePoints(0),
                                                                            v.maxCodePoints(4),
                                                                          ),
                                                                          v.description(
                                                                            'The four letter Mnemonic used within an XML file to identify a code',
                                                                          ),
                                                                        ),
                                                                      ),
                                                                      Description: v.pipe(
                                                                        v.pipe(
                                                                          v.string(),
                                                                          v.minCodePoints(1),
                                                                          v.maxCodePoints(350),
                                                                        ),
                                                                        v.description(
                                                                          'Description to describe the purpose of the code',
                                                                        ),
                                                                      ),
                                                                      Name: v.pipe(
                                                                        v.pipe(
                                                                          v.string(),
                                                                          v.minCodePoints(1),
                                                                          v.maxCodePoints(70),
                                                                        ),
                                                                        v.description(
                                                                          'Long name associated with the code',
                                                                        ),
                                                                      ),
                                                                    }),
                                                                    v.description(
                                                                      'Other fee type code which is not available in the standard code set',
                                                                    ),
                                                                  ),
                                                                ),
                                                                v.description(
                                                                  'Other fee type code which is not available in the standard code set',
                                                                ),
                                                              ),
                                                            ),
                                                          }),
                                                          v.description(
                                                            'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                                          ),
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                                      ),
                                                    ),
                                                  ),
                                                }),
                                                v.description('Details about the fees/charges'),
                                              ),
                                            ),
                                            v.minLength(1),
                                          ),
                                          v.description('Details about the fees/charges'),
                                        ),
                                      }),
                                      v.description('Overdraft fees and charges'),
                                    ),
                                  ),
                                  v.description('Overdraft fees and charges'),
                                ),
                              ),
                              OverdraftInterestChargingCoverage: v.optional(
                                v.pipe(
                                  v.picklist(['Banded', 'Tiered', 'Whole']),
                                  v.description(
                                    'Refers to which interest rate is applied when interests are tiered. For example, if an overdraft balance is £2k and the interest tiers are:- 0-£500 0.1%, 500-1000 0.2%, 1000-10000 0.5%, then the applicable interest rate could either be 0.5% of the entire balance (since the account balance sits in the top interest tier) or (0.1%*500)+(0.2%*500)+(0.5%*1000). In the 1st situation, we say the interest is applied to the ‘Whole’ of the account balance,  and in the 2nd that it is ‘Tiered’.',
                                  ),
                                ),
                              ),
                              RepresentativeAPR: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
                                  v.description(
                                    'An annual percentage rate (APR) is the annual rate charged for borrowing or earned through an investment. APR is expressed as a percentage that represents the actual yearly cost of funds over the term of a loan. This includes any fees or additional costs associated with the transaction but does not take compounding into account.',
                                  ),
                                ),
                              ),
                              TierValueMax: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                                  v.description('Maximum value of Overdraft Tier/Band'),
                                ),
                              ),
                              TierValueMin: v.pipe(
                                v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                                v.description('Minimum value of Overdraft Tier/Band'),
                              ),
                            }),
                            v.description('Provides overdraft details for a specific tier or band'),
                          ),
                        ),
                        v.minLength(1),
                      ),
                      v.description('Provides overdraft details for a specific tier or band'),
                    ),
                    OverdraftType: v.optional(
                      v.pipe(
                        v.picklist(['Committed', 'OnDemand']),
                        v.description(
                          "An overdraft can either be 'committed' which means that the facility cannot be withdrawn without reasonable notification before it's agreed end date, or 'on demand' which means that the financial institution can demand repayment at any point in time.",
                        ),
                      ),
                    ),
                    TierBandMethod: v.pipe(
                      v.picklist(['Banded', 'Tiered', 'Whole']),
                      v.description(
                        "The methodology of how overdraft is charged. It can be:\n'Whole'  Where the same charge/rate is applied to the entirety of the overdraft balance (where charges are applicable). \n'Tiered' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount tiers defined by the lending financial organisation\n'Banded' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount bands defined by a government organisation.",
                      ),
                    ),
                  }),
                  v.description('Tier band set details'),
                ),
              ),
              v.minLength(1),
            ),
            v.description('Tier band set details'),
          ),
        }),
        v.description('Borrowing details'),
      ),
      ProductDetails: v.partial(
        v.strictObject({
          FeeFreeLength: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The length/duration of the fee free period'),
          ),
          FeeFreeLengthPeriod: v.pipe(
            v.picklist(['Day', 'Half Year', 'Month', 'Quarter', 'Week', 'Year']),
            v.description(
              'The unit of period (days, weeks, months etc.) of the promotional length',
            ),
          ),
          Notes: v.pipe(
            v.array(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                v.description('maxLength 2000 text'),
              ),
            ),
            v.description('Optional additional notes to supplement the Core product details'),
          ),
          Segment: v.pipe(
            v.array(
              v.pipe(
                v.picklist([
                  'ClientAccount',
                  'Standard',
                  'NonCommercialChaitiesClbSoc',
                  'NonCommercialPublicAuthGovt',
                  'Religious',
                  'SectorSpecific',
                  'Startup',
                  'Switcher',
                ]),
                v.description(
                  'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\n\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to BCA products, they are segmented in relation to different markets that they wish to focus on. ',
                ),
              ),
            ),
            v.description(
              'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\n\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to BCA products, they are segmented in relation to different markets that they wish to focus on. ',
            ),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'OBBCAData1' }),
)

export type OBBCAData1 = v.InferOutput<typeof OBBCAData1Schema>

export const OBBalanceType1CodeSchema = v.pipe(
  v.pipe(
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
    v.description('Balance type, in a coded form.'),
  ),
  v.metadata({ ref: 'OBBalanceType1Code' }),
)

export type OBBalanceType1Code = v.InferOutput<typeof OBBalanceType1CodeSchema>

export const OBBankTransactionCodeStructure1Schema = v.pipe(
  v.pipe(
    v.object({
      Code: v.pipe(v.string(), v.description('Specifies the family within a domain.')),
      SubCode: v.pipe(
        v.string(),
        v.description('Specifies the sub-product family within a specific family.'),
      ),
    }),
    v.description(
      'Set of elements used to fully identify the type of underlying transaction resulting in an entry.',
    ),
  ),
  v.metadata({ ref: 'OBBankTransactionCodeStructure1' }),
)

export type OBBankTransactionCodeStructure1 = v.InferOutput<
  typeof OBBankTransactionCodeStructure1Schema
>

export const OBBeneficiaryType1CodeSchema = v.pipe(
  v.pipe(v.picklist(['Trusted', 'Ordinary']), v.description('Specifies the Beneficiary Type.')),
  v.metadata({ ref: 'OBBeneficiaryType1Code' }),
)

export type OBBeneficiaryType1Code = v.InferOutput<typeof OBBeneficiaryType1CodeSchema>

export const OBCashAccount50Schema = v.pipe(
  v.pipe(
    v.object({
      Identification: Identification0Schema,
      Name: v.optional(Name0Schema),
      SchemeName: OBExternalAccountIdentification4CodeSchema,
      SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
    }),
    v.description('Provides the details to identify the beneficiary account.'),
  ),
  v.metadata({ ref: 'OBCashAccount5_0' }),
)

export type OBCashAccount50 = v.InferOutput<typeof OBCashAccount50Schema>

export const PostCodeSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
    v.description(
      'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail.',
    ),
  ),
  v.metadata({ ref: 'PostCode' }),
)

export type PostCode = v.InferOutput<typeof PostCodeSchema>

export const StreetNameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
    v.description('Name of a street or thoroughfare.'),
  ),
  v.metadata({ ref: 'StreetName' }),
)

export type StreetName = v.InferOutput<typeof StreetNameSchema>

export const TownNameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
    v.description('Name of a built-up area, with defined boundaries, and a local government.'),
  ),
  v.metadata({ ref: 'TownName' }),
)

export type TownName = v.InferOutput<typeof TownNameSchema>

export const OBPostalAddress6Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AddressLine: v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
              v.description(
                'Information that locates and identifies a specific address, as defined by postal services, presented in free format text.',
              ),
            ),
          ),
          v.minLength(0),
          v.maxLength(7),
        ),
        AddressType: OBAddressTypeCodeSchema,
        BuildingNumber: BuildingNumberSchema,
        Country: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{2,2}$/)),
          v.description('Nation with its own government.'),
        ),
        CountrySubDivision: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description('Identifies a subdivision of a country such as state, region, county.'),
        ),
        Department: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
          v.description('Identification of a division of a large organisation or building.'),
        ),
        PostCode: PostCodeSchema,
        StreetName: StreetNameSchema,
        SubDepartment: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
          v.description('Identification of a sub-division of a large organisation or building.'),
        ),
        TownName: TownNameSchema,
      }),
    ),
    v.description(
      'Information that locates and identifies a specific address, as defined by postal services.',
    ),
  ),
  v.metadata({ ref: 'OBPostalAddress6' }),
)

export type OBPostalAddress6 = v.InferOutput<typeof OBPostalAddress6Schema>

export const OBBranchAndFinancialInstitutionIdentification60Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Identification: Identification1Schema,
        Name: Name1Schema,
        PostalAddress: OBPostalAddress6Schema,
        SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema,
      }),
    ),
    v.description(
      'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
    ),
  ),
  v.metadata({ ref: 'OBBranchAndFinancialInstitutionIdentification6_0' }),
)

export type OBBranchAndFinancialInstitutionIdentification60 = v.InferOutput<
  typeof OBBranchAndFinancialInstitutionIdentification60Schema
>

export const ReferenceSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
    v.description(
      "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
    ),
  ),
  v.metadata({ ref: 'Reference' }),
)

export type Reference = v.InferOutput<typeof ReferenceSchema>

export const OBSupplementaryData1Schema = v.pipe(
  v.pipe(
    v.partial(v.looseObject({})),
    v.description(
      'Additional information that can not be captured in the structured fields and/or any other specific block.',
    ),
  ),
  v.metadata({ ref: 'OBSupplementaryData1' }),
)

export type OBSupplementaryData1 = v.InferOutput<typeof OBSupplementaryData1Schema>

export const OBBeneficiary5Schema = v.pipe(
  v.partial(
    v.strictObject({
      AccountId: AccountIdSchema,
      BeneficiaryId: BeneficiaryIdSchema,
      BeneficiaryType: OBBeneficiaryType1CodeSchema,
      CreditorAccount: OBCashAccount50Schema,
      CreditorAgent: OBBranchAndFinancialInstitutionIdentification60Schema,
      Reference: ReferenceSchema,
      SupplementaryData: OBSupplementaryData1Schema,
    }),
  ),
  v.metadata({ ref: 'OBBeneficiary5' }),
)

export type OBBeneficiary5 = v.InferOutput<typeof OBBeneficiary5Schema>

export const OBBeneficiary5BasicSchema = v.pipe(
  v.partial(
    v.strictObject({
      AccountId: AccountIdSchema,
      BeneficiaryId: BeneficiaryIdSchema,
      BeneficiaryType: OBBeneficiaryType1CodeSchema,
      Reference: ReferenceSchema,
      SupplementaryData: OBSupplementaryData1Schema,
    }),
  ),
  v.metadata({ ref: 'OBBeneficiary5Basic' }),
)

export type OBBeneficiary5Basic = v.InferOutput<typeof OBBeneficiary5BasicSchema>

export const OBBeneficiary5DetailSchema = v.pipe(
  v.strictObject({
    AccountId: v.optional(AccountIdSchema),
    BeneficiaryId: v.optional(BeneficiaryIdSchema),
    BeneficiaryType: v.optional(OBBeneficiaryType1CodeSchema),
    CreditorAccount: OBCashAccount50Schema,
    CreditorAgent: v.optional(OBBranchAndFinancialInstitutionIdentification60Schema),
    Reference: v.optional(ReferenceSchema),
    SupplementaryData: v.optional(OBSupplementaryData1Schema),
  }),
  v.metadata({ ref: 'OBBeneficiary5Detail' }),
)

export type OBBeneficiary5Detail = v.InferOutput<typeof OBBeneficiary5DetailSchema>

export const OBBranchAndFinancialInstitutionIdentification51Schema = v.pipe(
  v.pipe(
    v.object({
      Identification: Identification1Schema,
      SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema,
    }),
    v.description(
      'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
    ),
  ),
  v.metadata({ ref: 'OBBranchAndFinancialInstitutionIdentification5_1' }),
)

export type OBBranchAndFinancialInstitutionIdentification51 = v.InferOutput<
  typeof OBBranchAndFinancialInstitutionIdentification51Schema
>

export const OBBranchAndFinancialInstitutionIdentification61Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Identification: Identification2Schema,
        Name: Name1Schema,
        PostalAddress: OBPostalAddress6Schema,
        SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema,
      }),
    ),
    v.description('Financial institution servicing an account for the creditor.'),
  ),
  v.metadata({ ref: 'OBBranchAndFinancialInstitutionIdentification6_1' }),
)

export type OBBranchAndFinancialInstitutionIdentification61 = v.InferOutput<
  typeof OBBranchAndFinancialInstitutionIdentification61Schema
>

export const OBBranchAndFinancialInstitutionIdentification62Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Identification: Identification2Schema,
        Name: Name1Schema,
        PostalAddress: OBPostalAddress6Schema,
        SchemeName: OBExternalFinancialInstitutionIdentification4CodeSchema,
      }),
    ),
    v.description('Financial institution servicing an account for the debtor.'),
  ),
  v.metadata({ ref: 'OBBranchAndFinancialInstitutionIdentification6_2' }),
)

export type OBBranchAndFinancialInstitutionIdentification62 = v.InferOutput<
  typeof OBBranchAndFinancialInstitutionIdentification62Schema
>

export const OBCashAccount51Schema = v.pipe(
  v.pipe(
    v.object({
      Identification: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('Beneficiary account identification.'),
      ),
      Name: v.optional(Name0Schema),
      SchemeName: OBExternalAccountIdentification4CodeSchema,
      SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
    }),
    v.description('Provides the details to identify the beneficiary account.'),
  ),
  v.metadata({ ref: 'OBCashAccount5_1' }),
)

export type OBCashAccount51 = v.InferOutput<typeof OBCashAccount51Schema>

export const OBCashAccount60Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Identification: Identification0Schema,
        Name: Name0Schema,
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        SecondaryIdentification: SecondaryIdentificationSchema,
      }),
    ),
    v.description(
      'Unambiguous identification of the account of the creditor, in the case of a debit transaction.',
    ),
  ),
  v.metadata({ ref: 'OBCashAccount6_0' }),
)

export type OBCashAccount60 = v.InferOutput<typeof OBCashAccount60Schema>

export const OBCashAccount61Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Identification: Identification0Schema,
        Name: Name0Schema,
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        SecondaryIdentification: SecondaryIdentificationSchema,
      }),
    ),
    v.description(
      'Unambiguous identification of the account of the debtor, in the case of a crebit transaction.',
    ),
  ),
  v.metadata({ ref: 'OBCashAccount6_1' }),
)

export type OBCashAccount61 = v.InferOutput<typeof OBCashAccount61Schema>

export const OBCreditDebitCode0Schema = v.pipe(
  v.pipe(
    v.picklist(['Credit', 'Debit']),
    v.description(
      'Indicates whether the amount is a credit or a debit. \nUsage: A zero amount is considered to be a credit amount.',
    ),
  ),
  v.metadata({ ref: 'OBCreditDebitCode_0' }),
)

export type OBCreditDebitCode0 = v.InferOutput<typeof OBCreditDebitCode0Schema>

export const OBCreditDebitCode1Schema = v.pipe(
  v.pipe(
    v.picklist(['Credit', 'Debit']),
    v.description('Indicates whether the transaction is a credit or a debit entry.'),
  ),
  v.metadata({ ref: 'OBCreditDebitCode_1' }),
)

export type OBCreditDebitCode1 = v.InferOutput<typeof OBCreditDebitCode1Schema>

export const OBCreditDebitCode2Schema = v.pipe(
  v.pipe(
    v.picklist(['Credit', 'Debit']),
    v.description(
      'Indicates whether the balance is a credit or a debit balance. \nUsage: A zero balance is considered to be a credit balance.',
    ),
  ),
  v.metadata({ ref: 'OBCreditDebitCode_2' }),
)

export type OBCreditDebitCode2 = v.InferOutput<typeof OBCreditDebitCode2Schema>

export const OBCurrencyExchange5Schema = v.pipe(
  v.pipe(
    v.object({
      ContractIdentification: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification to unambiguously identify the foreign exchange contract.',
          ),
        ),
      ),
      ExchangeRate: v.pipe(
        v.number(),
        v.description(
          'Factor used to convert an amount from one currency into another. This reflects the price at which one currency was bought with another currency.\nUsage: ExchangeRate expresses the ratio between UnitCurrency and QuotedCurrency (ExchangeRate = UnitCurrency/QuotedCurrency).',
        ),
      ),
      InstructedAmount: v.optional(
        v.pipe(
          v.object({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCode1Schema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.',
          ),
        ),
      ),
      QuotationDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Date and time at which an exchange rate is quoted.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          ),
        ),
      ),
      SourceCurrency: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
        v.description('Currency from which an amount is to be converted in a currency conversion.'),
      ),
      TargetCurrency: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
          v.description(
            'Currency into which an amount is to be converted in a currency conversion.',
          ),
        ),
      ),
      UnitCurrency: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
          v.description(
            'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
          ),
        ),
      ),
    }),
    v.description('Set of elements used to provide details on the currency exchange.'),
  ),
  v.metadata({ ref: 'OBCurrencyExchange5' }),
)

export type OBCurrencyExchange5 = v.InferOutput<typeof OBCurrencyExchange5Schema>

export const OBEntryStatus1CodeSchema = v.pipe(
  v.pipe(
    v.picklist(['Booked', 'Pending']),
    v.description('Status of a transaction entry on the books of the account servicer.'),
  ),
  v.metadata({ ref: 'OBEntryStatus1Code' }),
)

export type OBEntryStatus1Code = v.InferOutput<typeof OBEntryStatus1CodeSchema>

export const OBError1Schema = v.pipe(
  v.pipe(
    v.strictObject({
      ErrorCode: v.pipe(
        v.string(),
        v.description('Low level textual error code, e.g., UK.OBIE.Field.Missing'),
      ),
      Message: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
        v.description(
          "A description of the error that occurred. e.g., 'A mandatory field isn't supplied' or 'RequestedExecutionDateTime must be in future'\nOBIE doesn't standardise this field",
        ),
      ),
      Path: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
          v.description(
            'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
          ),
        ),
      ),
      Url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'URL to help remediate the problem, or provide more information, or to API Reference, or help etc',
          ),
        ),
      ),
    }),
    v.check((input) => Object.keys(input).length >= 1),
  ),
  v.metadata({ ref: 'OBError1' }),
)

export type OBError1 = v.InferOutput<typeof OBError1Schema>

export const OBErrorResponse1Schema = v.pipe(
  v.pipe(
    v.strictObject({
      Code: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
        v.description('High level textual error code, to help categorize the errors.'),
      ),
      Errors: v.pipe(v.array(OBError1Schema), v.minLength(1)),
      Id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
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
  ),
  v.metadata({ ref: 'OBErrorResponse1' }),
)

export type OBErrorResponse1 = v.InferOutput<typeof OBErrorResponse1Schema>

export const OBExternalAccountRole1CodeSchema = v.pipe(
  v.pipe(v.string(), v.description('A party’s role with respect to the related account.')),
  v.metadata({ ref: 'OBExternalAccountRole1Code' }),
)

export type OBExternalAccountRole1Code = v.InferOutput<typeof OBExternalAccountRole1CodeSchema>

export const OBExternalDirectDebitStatus1CodeSchema = v.pipe(
  v.pipe(
    v.picklist(['Active', 'Inactive']),
    v.description('Specifies the status of the direct debit in code form.'),
  ),
  v.metadata({ ref: 'OBExternalDirectDebitStatus1Code' }),
)

export type OBExternalDirectDebitStatus1Code = v.InferOutput<
  typeof OBExternalDirectDebitStatus1CodeSchema
>

export const OBExternalLegalStructureType1CodeSchema = v.pipe(
  v.pipe(v.string(), v.description('Legal standing of the party.')),
  v.metadata({ ref: 'OBExternalLegalStructureType1Code' }),
)

export type OBExternalLegalStructureType1Code = v.InferOutput<
  typeof OBExternalLegalStructureType1CodeSchema
>

export const OBExternalPartyType1CodeSchema = v.pipe(
  v.pipe(v.picklist(['Delegate', 'Joint', 'Sole']), v.description('Party type, in a coded form.')),
  v.metadata({ ref: 'OBExternalPartyType1Code' }),
)

export type OBExternalPartyType1Code = v.InferOutput<typeof OBExternalPartyType1CodeSchema>

export const OBExternalScheduleType1CodeSchema = v.pipe(
  v.pipe(
    v.picklist(['Arrival', 'Execution']),
    v.description('Specifies the scheduled payment date type requested'),
  ),
  v.metadata({ ref: 'OBExternalScheduleType1Code' }),
)

export type OBExternalScheduleType1Code = v.InferOutput<typeof OBExternalScheduleType1CodeSchema>

export const OBExternalStandingOrderStatus1CodeSchema = v.pipe(
  v.pipe(
    v.picklist(['Active', 'Inactive']),
    v.description('Specifies the status of the standing order in code form.'),
  ),
  v.metadata({ ref: 'OBExternalStandingOrderStatus1Code' }),
)

export type OBExternalStandingOrderStatus1Code = v.InferOutput<
  typeof OBExternalStandingOrderStatus1CodeSchema
>

export const OBExternalStatementAmountType1CodeSchema = v.pipe(
  v.pipe(v.string(), v.description('Amount type, in a coded form.')),
  v.metadata({ ref: 'OBExternalStatementAmountType1Code' }),
)

export type OBExternalStatementAmountType1Code = v.InferOutput<
  typeof OBExternalStatementAmountType1CodeSchema
>

export const OBExternalStatementBenefitType1CodeSchema = v.pipe(
  v.pipe(v.string(), v.description('Benefit type, in a coded form.')),
  v.metadata({ ref: 'OBExternalStatementBenefitType1Code' }),
)

export type OBExternalStatementBenefitType1Code = v.InferOutput<
  typeof OBExternalStatementBenefitType1CodeSchema
>

export const OBExternalStatementDateTimeType1CodeSchema = v.pipe(
  v.pipe(v.string(), v.description('Date time type, in a coded form.')),
  v.metadata({ ref: 'OBExternalStatementDateTimeType1Code' }),
)

export type OBExternalStatementDateTimeType1Code = v.InferOutput<
  typeof OBExternalStatementDateTimeType1CodeSchema
>

export const OBExternalStatementFeeFrequency1CodeSchema = v.pipe(
  v.pipe(v.string(), v.description('How frequently the fee is applied to the Account.')),
  v.metadata({ ref: 'OBExternalStatementFeeFrequency1Code' }),
)

export type OBExternalStatementFeeFrequency1Code = v.InferOutput<
  typeof OBExternalStatementFeeFrequency1CodeSchema
>

export const OBExternalStatementFeeRateType1CodeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Description that may be available for the statement fee rate type.'),
  ),
  v.metadata({ ref: 'OBExternalStatementFeeRateType1Code' }),
)

export type OBExternalStatementFeeRateType1Code = v.InferOutput<
  typeof OBExternalStatementFeeRateType1CodeSchema
>

export const OBExternalStatementFeeType1CodeSchema = v.pipe(
  v.pipe(v.string(), v.description('Fee type, in a coded form.')),
  v.metadata({ ref: 'OBExternalStatementFeeType1Code' }),
)

export type OBExternalStatementFeeType1Code = v.InferOutput<
  typeof OBExternalStatementFeeType1CodeSchema
>

export const OBExternalStatementInterestFrequency1CodeSchema = v.pipe(
  v.pipe(v.string(), v.description('Specifies the statement fee type requested')),
  v.metadata({ ref: 'OBExternalStatementInterestFrequency1Code' }),
)

export type OBExternalStatementInterestFrequency1Code = v.InferOutput<
  typeof OBExternalStatementInterestFrequency1CodeSchema
>

export const OBExternalStatementInterestRateType1CodeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Description that may be available for the statement Interest rate type.'),
  ),
  v.metadata({ ref: 'OBExternalStatementInterestRateType1Code' }),
)

export type OBExternalStatementInterestRateType1Code = v.InferOutput<
  typeof OBExternalStatementInterestRateType1CodeSchema
>

export const OBExternalStatementInterestType1CodeSchema = v.pipe(
  v.pipe(v.string(), v.description('Interest amount type, in a coded form.')),
  v.metadata({ ref: 'OBExternalStatementInterestType1Code' }),
)

export type OBExternalStatementInterestType1Code = v.InferOutput<
  typeof OBExternalStatementInterestType1CodeSchema
>

export const OBExternalStatementRateType1CodeSchema = v.pipe(
  v.pipe(v.string(), v.description('Statement rate type, in a coded form.')),
  v.metadata({ ref: 'OBExternalStatementRateType1Code' }),
)

export type OBExternalStatementRateType1Code = v.InferOutput<
  typeof OBExternalStatementRateType1CodeSchema
>

export const OBExternalStatementType1CodeSchema = v.pipe(
  v.pipe(
    v.picklist(['AccountClosure', 'AccountOpening', 'Annual', 'Interim', 'RegularPeriodic']),
    v.description('Statement type, in a coded form.'),
  ),
  v.metadata({ ref: 'OBExternalStatementType1Code' }),
)

export type OBExternalStatementType1Code = v.InferOutput<typeof OBExternalStatementType1CodeSchema>

export const OBExternalStatementValueType1CodeSchema = v.pipe(
  v.pipe(v.string(), v.description('Statement value type, in a coded form.')),
  v.metadata({ ref: 'OBExternalStatementValueType1Code' }),
)

export type OBExternalStatementValueType1Code = v.InferOutput<
  typeof OBExternalStatementValueType1CodeSchema
>

export const OBMerchantDetails1Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MerchantCategoryCode: v.pipe(
          v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(4)),
          v.description(
            'Category code conform to ISO 18245, related to the type of services or goods the merchant provides for the transaction.',
          ),
        ),
        MerchantName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
          v.description('Name by which the merchant is known.'),
        ),
      }),
    ),
    v.description('Details of the merchant involved in the transaction.'),
  ),
  v.metadata({ ref: 'OBMerchantDetails1' }),
)

export type OBMerchantDetails1 = v.InferOutput<typeof OBMerchantDetails1Schema>

export const OBPCAData1Schema = v.pipe(
  v.partial(
    v.strictObject({
      CreditInterest: v.pipe(
        v.strictObject({
          TierBandSet: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    CalculationMethod: v.optional(
                      v.pipe(
                        v.picklist(['Compound', 'SimpleInterest']),
                        v.description('Methods of calculating interest'),
                      ),
                    ),
                    Destination: v.optional(
                      v.pipe(
                        v.picklist(['PayAway', 'SelfCredit']),
                        v.description(
                          'Describes whether accrued interest is payable only to the PCA or to another bank account',
                        ),
                      ),
                    ),
                    Notes: v.optional(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                            v.description('maxLength 2000 text'),
                          ),
                        ),
                        v.description(
                          'Optional additional notes to supplement the Tier Band Set details',
                        ),
                      ),
                    ),
                    TierBand: v.pipe(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              AER: v.pipe(
                                v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
                                v.description(
                                  'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \n\nRead more: Annual Equivalent Rate (AER) http://www.investopedia.com/terms/a/aer.asp#ixzz4gfR7IO1A',
                                ),
                              ),
                              ApplicationFrequency: v.pipe(
                                v.picklist([
                                  'PerAcademicTerm',
                                  'Daily',
                                  'HalfYearly',
                                  'Monthly',
                                  'Other',
                                  'Quarterly',
                                  'PerStatementDate',
                                  'Weekly',
                                  'Yearly',
                                ]),
                                v.description(
                                  "How often is interest applied to the PCA for this tier/band i.e. how often the financial institution pays accumulated interest to the customer's PCA.",
                                ),
                              ),
                              BankInterestRate: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
                                  v.description('Bank Interest for the PCA product'),
                                ),
                              ),
                              BankInterestRateType: v.optional(
                                v.pipe(
                                  v.picklist(['LinkedBaseRate', 'Gross', 'Net', 'Other']),
                                  v.description(
                                    'Interest rate types, other than AER, which financial institutions may use to describe the annual interest rate payable to the PCA.',
                                  ),
                                ),
                              ),
                              CalculationFrequency: v.optional(
                                v.pipe(
                                  v.picklist([
                                    'PerAcademicTerm',
                                    'Daily',
                                    'HalfYearly',
                                    'Monthly',
                                    'Other',
                                    'Quarterly',
                                    'PerStatementDate',
                                    'Weekly',
                                    'Yearly',
                                  ]),
                                  v.description(
                                    'How often is credit interest calculated for the account.',
                                  ),
                                ),
                              ),
                              DepositInterestAppliedCoverage: v.optional(
                                v.pipe(
                                  v.picklist(['Tiered', 'Whole']),
                                  v.description('Amount on which Interest applied.'),
                                ),
                              ),
                              FixedVariableInterestRateType: v.pipe(
                                v.picklist(['Fixed', 'Variable']),
                                v.description('Type of interest rate, Fixed or Variable'),
                              ),
                              Identification: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                                  v.description(
                                    'Unique and unambiguous identification of a  Tier Band for a PCA.',
                                  ),
                                ),
                              ),
                              Notes: v.optional(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                                      v.description('maxLength 2000 text'),
                                    ),
                                  ),
                                  v.description(
                                    'Optional additional notes to supplement the Tier Band details',
                                  ),
                                ),
                              ),
                              OtherApplicationFrequency: v.optional(
                                v.pipe(
                                  v.strictObject({
                                    Code: v.optional(
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^\w{0,4}$/),
                                          v.minCodePoints(0),
                                          v.maxCodePoints(4),
                                        ),
                                        v.description(
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                        ),
                                      ),
                                    ),
                                    Description: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                                      v.description(
                                        'Description to describe the purpose of the code',
                                      ),
                                    ),
                                    Name: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                                      v.description('Long name associated with the code'),
                                    ),
                                  }),
                                  v.description(
                                    'Other application frequencies that are not available in the standard code list',
                                  ),
                                ),
                              ),
                              OtherBankInterestType: v.optional(
                                v.pipe(
                                  v.strictObject({
                                    Code: v.optional(
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^\w{0,4}$/),
                                          v.minCodePoints(0),
                                          v.maxCodePoints(4),
                                        ),
                                        v.description(
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                        ),
                                      ),
                                    ),
                                    Description: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                                      v.description(
                                        'Description to describe the purpose of the code',
                                      ),
                                    ),
                                    Name: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                                      v.description('Long name associated with the code'),
                                    ),
                                  }),
                                  v.description(
                                    'Other interest rate types which are not available in the standard code list',
                                  ),
                                ),
                              ),
                              OtherCalculationFrequency: v.optional(
                                v.pipe(
                                  v.strictObject({
                                    Code: v.optional(
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^\w{0,4}$/),
                                          v.minCodePoints(0),
                                          v.maxCodePoints(4),
                                        ),
                                        v.description(
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                        ),
                                      ),
                                    ),
                                    Description: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                                      v.description(
                                        'Description to describe the purpose of the code',
                                      ),
                                    ),
                                    Name: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                                      v.description('Long name associated with the code'),
                                    ),
                                  }),
                                  v.description(
                                    'Other calculation frequency which is not available in the standard code set.',
                                  ),
                                ),
                              ),
                              TierValueMaximum: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                                  v.description(
                                    'Maximum deposit value for which the credit interest tier applies.',
                                  ),
                                ),
                              ),
                              TierValueMinimum: v.pipe(
                                v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                                v.description(
                                  'Minimum deposit value for which the credit interest tier applies.',
                                ),
                              ),
                            }),
                            v.description('Tier Band Details'),
                          ),
                        ),
                        v.minLength(1),
                      ),
                      v.description('Tier Band Details'),
                    ),
                    TierBandMethod: v.pipe(
                      v.picklist(['Tiered', 'Whole']),
                      v.description(
                        'The methodology of how credit interest is charged. It can be:-\n\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n\n3. Whole\nThe same interest rate is applied irrespective of the PCA balance',
                      ),
                    ),
                  }),
                  v.description(
                    'The group of tiers or bands for which credit interest can be applied.',
                  ),
                ),
              ),
              v.minLength(1),
            ),
            v.description('The group of tiers or bands for which credit interest can be applied.'),
          ),
        }),
        v.description('Details about the interest that may be payable to the PCA account holders'),
      ),
      OtherFeesCharges: v.pipe(
        v.strictObject({
          FeeChargeCap: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    CappingPeriod: v.optional(
                      v.pipe(
                        v.picklist([
                          'AcademicTerm',
                          'Day',
                          'Half Year',
                          'Month',
                          'Quarter',
                          'Week',
                          'Year',
                        ]),
                        v.description(
                          'Period e.g. day, week, month etc. for which the fee/charge is capped',
                        ),
                      ),
                    ),
                    FeeCapAmount: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                        v.description(
                          'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                        ),
                      ),
                    ),
                    FeeCapOccurrence: v.optional(
                      v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description(
                          'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                        ),
                      ),
                    ),
                    FeeType: v.pipe(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.picklist([
                              'ServiceCAccountFee',
                              'ServiceCAccountFeeMonthly',
                              'ServiceCOther',
                              'Other',
                            ]),
                            v.description('Fee/charge type which is being capped'),
                          ),
                        ),
                        v.minLength(1),
                      ),
                      v.description('Fee/charge type which is being capped'),
                    ),
                    MinMaxType: v.pipe(
                      v.picklist(['Minimum', 'Maximum']),
                      v.description(
                        'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                      ),
                    ),
                    Notes: v.optional(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                            v.description('maxLength 2000 text'),
                          ),
                        ),
                        v.description('Free text for adding  extra details for fee charge cap'),
                      ),
                    ),
                    OtherFeeType: v.optional(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              Code: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^\w{0,4}$/),
                                    v.minCodePoints(0),
                                    v.maxCodePoints(4),
                                  ),
                                  v.description(
                                    'The four letter Mnemonic used within an XML file to identify a code',
                                  ),
                                ),
                              ),
                              Description: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                                v.description('Description to describe the purpose of the code'),
                              ),
                              Name: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                                v.description('Long name associated with the code'),
                              ),
                            }),
                            v.description(
                              'Other fee type code which is not available in the standard code set',
                            ),
                          ),
                        ),
                        v.description(
                          'Other fee type code which is not available in the standard code set',
                        ),
                      ),
                    ),
                  }),
                  v.description(
                    'Details about any caps (maximum charges) that apply to a particular fee/charge',
                  ),
                ),
              ),
              v.description(
                'Details about any caps (maximum charges) that apply to a particular fee/charge',
              ),
            ),
          ),
          FeeChargeDetail: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    ApplicationFrequency: v.pipe(
                      v.picklist([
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
                      ]),
                      v.description('How frequently the fee/charge is applied to the account'),
                    ),
                    CalculationFrequency: v.optional(
                      v.pipe(
                        v.picklist([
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
                        ]),
                        v.description('How frequently the fee/charge is calculated'),
                      ),
                    ),
                    FeeAmount: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                        v.description(
                          'Fee Amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                        ),
                      ),
                    ),
                    FeeApplicableRange: v.optional(
                      v.pipe(
                        v.partial(
                          v.strictObject({
                            MaximumAmount: v.pipe(
                              v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                              v.description(
                                'Maximum Amount on which fee is applicable (where it is expressed as an amount)',
                              ),
                            ),
                            MaximumRate: v.pipe(
                              v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
                              v.description(
                                'Maximum rate on which fee/charge is applicable(where it is expressed as an rate)',
                              ),
                            ),
                            MinimumAmount: v.pipe(
                              v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                              v.description(
                                'Minimum Amount on which fee/charge is applicable (where it is expressed as an amount)',
                              ),
                            ),
                            MinimumRate: v.pipe(
                              v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
                              v.description(
                                'Minimum rate on which fee/charge is applicable(where it is expressed as an rate)',
                              ),
                            ),
                          }),
                        ),
                        v.description('Range or amounts or rates for which the fee/charge applies'),
                      ),
                    ),
                    FeeCategory: v.pipe(
                      v.picklist(['Other', 'Servicing']),
                      v.description('Categorisation of fees and charges into standard categories.'),
                    ),
                    FeeChargeCap: v.optional(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              CappingPeriod: v.optional(
                                v.pipe(
                                  v.picklist([
                                    'AcademicTerm',
                                    'Day',
                                    'Half Year',
                                    'Month',
                                    'Quarter',
                                    'Week',
                                    'Year',
                                  ]),
                                  v.description(
                                    'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                  ),
                                ),
                              ),
                              FeeCapAmount: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                                  v.description(
                                    'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                                  ),
                                ),
                              ),
                              FeeCapOccurrence: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.minValue(-3.4028234663852886e38),
                                    v.maxValue(3.4028234663852886e38),
                                  ),
                                  v.description(
                                    'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                  ),
                                ),
                              ),
                              FeeType: v.pipe(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.picklist([
                                        'ServiceCAccountFee',
                                        'ServiceCAccountFeeMonthly',
                                        'ServiceCOther',
                                        'Other',
                                      ]),
                                      v.description('Fee/charge type which is being capped'),
                                    ),
                                  ),
                                  v.minLength(1),
                                ),
                                v.description('Fee/charge type which is being capped'),
                              ),
                              MinMaxType: v.pipe(
                                v.picklist(['Minimum', 'Maximum']),
                                v.description(
                                  'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                ),
                              ),
                              Notes: v.optional(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                                      v.description('maxLength 2000 text'),
                                    ),
                                  ),
                                  v.description(
                                    'Free text for adding  extra details for fee charge cap',
                                  ),
                                ),
                              ),
                              OtherFeeType: v.optional(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.object({
                                        Code: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^\w{0,4}$/),
                                              v.minCodePoints(0),
                                              v.maxCodePoints(4),
                                            ),
                                            v.description(
                                              'The four letter Mnemonic used within an XML file to identify a code',
                                            ),
                                          ),
                                        ),
                                        Description: v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.minCodePoints(1),
                                            v.maxCodePoints(350),
                                          ),
                                          v.description(
                                            'Description to describe the purpose of the code',
                                          ),
                                        ),
                                        Name: v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.minCodePoints(1),
                                            v.maxCodePoints(70),
                                          ),
                                          v.description('Long name associated with the code'),
                                        ),
                                      }),
                                      v.description(
                                        'Other fee type code which is not available in the standard code set',
                                      ),
                                    ),
                                  ),
                                  v.description(
                                    'Other fee type code which is not available in the standard code set',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Details about any caps (maximum charges) that apply to a particular fee/charge',
                            ),
                          ),
                        ),
                        v.description(
                          'Details about any caps (maximum charges) that apply to a particular fee/charge',
                        ),
                      ),
                    ),
                    FeeRate: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
                        v.description(
                          'Rate charged for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                        ),
                      ),
                    ),
                    FeeRateType: v.optional(
                      v.pipe(
                        v.picklist(['LinkedBaseRate', 'Gross', 'Net', 'Other']),
                        v.description(
                          'Rate type for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                        ),
                      ),
                    ),
                    FeeType: v.pipe(
                      v.picklist([
                        'ServiceCAccountFee',
                        'ServiceCAccountFeeMonthly',
                        'ServiceCOther',
                        'Other',
                      ]),
                      v.description('Fee/Charge Type'),
                    ),
                    Notes: v.optional(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                            v.description('maxLength 2000 text'),
                          ),
                        ),
                        v.description(
                          'Optional additional notes to supplement the fee/charge details.',
                        ),
                      ),
                    ),
                    OtherApplicationFrequency: v.optional(
                      v.pipe(
                        v.strictObject({
                          Code: v.optional(
                            v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^\w{0,4}$/),
                                v.minCodePoints(0),
                                v.maxCodePoints(4),
                              ),
                              v.description(
                                'The four letter Mnemonic used within an XML file to identify a code',
                              ),
                            ),
                          ),
                          Description: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                            v.description('Description to describe the purpose of the code'),
                          ),
                          Name: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                            v.description('Long name associated with the code'),
                          ),
                        }),
                        v.description(
                          'Other application frequencies not covered in the standard code list',
                        ),
                      ),
                    ),
                    OtherCalculationFrequency: v.optional(
                      v.pipe(
                        v.strictObject({
                          Code: v.optional(
                            v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^\w{0,4}$/),
                                v.minCodePoints(0),
                                v.maxCodePoints(4),
                              ),
                              v.description(
                                'The four letter Mnemonic used within an XML file to identify a code',
                              ),
                            ),
                          ),
                          Description: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                            v.description('Description to describe the purpose of the code'),
                          ),
                          Name: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                            v.description('Long name associated with the code'),
                          ),
                        }),
                        v.description(
                          'Other calculation frequency which is not available in standard code set.',
                        ),
                      ),
                    ),
                    OtherFeeCategoryType: v.optional(
                      v.strictObject({
                        Code: v.optional(
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^\w{0,4}$/),
                              v.minCodePoints(0),
                              v.maxCodePoints(4),
                            ),
                            v.description(
                              'The four letter Mnemonic used within an XML file to identify a code',
                            ),
                          ),
                        ),
                        Description: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                          v.description('Description to describe the purpose of the code'),
                        ),
                        Name: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                          v.description('Long name associated with the code'),
                        ),
                      }),
                    ),
                    OtherFeeRateType: v.optional(
                      v.pipe(
                        v.strictObject({
                          Code: v.optional(
                            v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^\w{0,4}$/),
                                v.minCodePoints(0),
                                v.maxCodePoints(4),
                              ),
                              v.description(
                                'The four letter Mnemonic used within an XML file to identify a code',
                              ),
                            ),
                          ),
                          Description: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                            v.description('Description to describe the purpose of the code'),
                          ),
                          Name: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                            v.description('Long name associated with the code'),
                          ),
                        }),
                        v.description(
                          'Other fee rate type which is not available in the standard code set',
                        ),
                      ),
                    ),
                    OtherFeeType: v.optional(
                      v.pipe(
                        v.strictObject({
                          Code: v.optional(
                            v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^\w{0,4}$/),
                                v.minCodePoints(0),
                                v.maxCodePoints(4),
                              ),
                              v.description(
                                'The four letter Mnemonic used within an XML file to identify a code',
                              ),
                            ),
                          ),
                          Description: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                            v.description('Description to describe the purpose of the code'),
                          ),
                          FeeCategory: v.pipe(
                            v.picklist(['Other', 'Servicing']),
                            v.description(
                              'Categorisation of fees and charges into standard categories.',
                            ),
                          ),
                          Name: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                            v.description('Long name associated with the code'),
                          ),
                        }),
                        v.description(
                          'Other Fee/charge type which is not available in the standard code set',
                        ),
                      ),
                    ),
                  }),
                  v.description('Other fees/charges details'),
                ),
              ),
              v.minLength(1),
            ),
            v.description('Other fees/charges details'),
          ),
        }),
        v.description(
          'Contains details of fees and charges which are not associated with either borrowing or features/benefits',
        ),
      ),
      Overdraft: v.pipe(
        v.strictObject({
          Notes: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                  v.description('maxLength 2000 text'),
                ),
              ),
              v.description('Associated Notes about the overdraft rates'),
            ),
          ),
          OverdraftTierBandSet: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    AuthorisedIndicator: v.optional(
                      v.pipe(
                        v.boolean(),
                        v.description(
                          'Indicates if the Overdraft is authorised (Y) or unauthorised (N)',
                        ),
                      ),
                    ),
                    BufferAmount: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                        v.description(
                          'When a customer exceeds their credit limit, a financial institution will not charge the customer unauthorised overdraft charges if they do not exceed by more than the buffer amount. Note: Authorised overdraft charges may still apply.',
                        ),
                      ),
                    ),
                    Identification: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                        v.description(
                          'Unique and unambiguous identification of a  Tier Band for a overdraft product.',
                        ),
                      ),
                    ),
                    Notes: v.optional(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                            v.description('maxLength 2000 text'),
                          ),
                        ),
                        v.description(
                          'Optional additional notes to supplement the overdraft Tier Band Set details',
                        ),
                      ),
                    ),
                    OverdraftFeesCharges: v.optional(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              OverdraftFeeChargeCap: v.optional(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.object({
                                        CappingPeriod: v.optional(
                                          v.pipe(
                                            v.picklist([
                                              'AcademicTerm',
                                              'Day',
                                              'Half Year',
                                              'Month',
                                              'Quarter',
                                              'Week',
                                              'Year',
                                            ]),
                                            v.description(
                                              'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                            ),
                                          ),
                                        ),
                                        FeeCapAmount: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                            ),
                                            v.description('Cap amount charged for a fee/charge'),
                                          ),
                                        ),
                                        FeeCapOccurrence: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.minValue(-3.4028234663852886e38),
                                              v.maxValue(3.4028234663852886e38),
                                            ),
                                            v.description(
                                              'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                            ),
                                          ),
                                        ),
                                        FeeType: v.pipe(
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.picklist([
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
                                                ]),
                                                v.description('Overdraft fee type'),
                                              ),
                                            ),
                                            v.minLength(1),
                                          ),
                                          v.description('Fee/charge type which is being capped'),
                                        ),
                                        MinMaxType: v.pipe(
                                          v.picklist(['Minimum', 'Maximum']),
                                          v.description(
                                            'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                          ),
                                        ),
                                        Notes: v.optional(
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(2000),
                                                ),
                                                v.description('maxLength 2000 text'),
                                              ),
                                            ),
                                            v.description(
                                              'Notes related to Overdraft fee charge cap',
                                            ),
                                          ),
                                        ),
                                        OtherFeeType: v.optional(
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.object({
                                                  Code: v.optional(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(/^\w{0,4}$/),
                                                        v.minCodePoints(0),
                                                        v.maxCodePoints(4),
                                                      ),
                                                      v.description(
                                                        'The four letter Mnemonic used within an XML file to identify a code',
                                                      ),
                                                    ),
                                                  ),
                                                  Description: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.minCodePoints(1),
                                                      v.maxCodePoints(350),
                                                    ),
                                                    v.description(
                                                      'Description to describe the purpose of the code',
                                                    ),
                                                  ),
                                                  Name: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.minCodePoints(1),
                                                      v.maxCodePoints(70),
                                                    ),
                                                    v.description(
                                                      'Long name associated with the code',
                                                    ),
                                                  ),
                                                }),
                                                v.description(
                                                  'Other fee type code which is not available in the standard code set',
                                                ),
                                              ),
                                            ),
                                            v.description(
                                              'Other fee type code which is not available in the standard code set',
                                            ),
                                          ),
                                        ),
                                        OverdraftControlIndicator: v.optional(
                                          v.pipe(
                                            v.boolean(),
                                            v.description(
                                              'Specifies for the overdraft control feature/benefit',
                                            ),
                                          ),
                                        ),
                                      }),
                                      v.description(
                                        'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                      ),
                                    ),
                                  ),
                                  v.description(
                                    'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                  ),
                                ),
                              ),
                              OverdraftFeeChargeDetail: v.pipe(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.object({
                                        ApplicationFrequency: v.pipe(
                                          v.picklist([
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
                                          ]),
                                          v.description(
                                            'Frequency at which the overdraft charge is applied to the account',
                                          ),
                                        ),
                                        CalculationFrequency: v.optional(
                                          v.pipe(
                                            v.picklist([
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
                                            ]),
                                            v.description(
                                              'How often is the overdraft fee/charge calculated for the account.',
                                            ),
                                          ),
                                        ),
                                        FeeAmount: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                            ),
                                            v.description(
                                              'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                                            ),
                                          ),
                                        ),
                                        FeeRate: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                                            ),
                                            v.description(
                                              'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                            ),
                                          ),
                                        ),
                                        FeeRateType: v.optional(
                                          v.pipe(
                                            v.picklist(['LinkedBaseRate', 'Gross', 'Net', 'Other']),
                                            v.description(
                                              'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                            ),
                                          ),
                                        ),
                                        FeeType: v.pipe(
                                          v.picklist([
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
                                          ]),
                                          v.description('Overdraft fee type'),
                                        ),
                                        IncrementalBorrowingAmount: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                            ),
                                            v.description(
                                              'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                                            ),
                                          ),
                                        ),
                                        Notes: v.optional(
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(2000),
                                                ),
                                                v.description('maxLength 2000 text'),
                                              ),
                                            ),
                                            v.description(
                                              'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                            ),
                                          ),
                                        ),
                                        OtherApplicationFrequency: v.optional(
                                          v.pipe(
                                            v.strictObject({
                                              Code: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^\w{0,4}$/),
                                                    v.minCodePoints(0),
                                                    v.maxCodePoints(4),
                                                  ),
                                                  v.description(
                                                    'The four letter Mnemonic used within an XML file to identify a code',
                                                  ),
                                                ),
                                              ),
                                              Description: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(350),
                                                ),
                                                v.description(
                                                  'Description to describe the purpose of the code',
                                                ),
                                              ),
                                              Name: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(70),
                                                ),
                                                v.description('Long name associated with the code'),
                                              ),
                                            }),
                                            v.description(
                                              'Other application frequencies that are not available in the standard code list',
                                            ),
                                          ),
                                        ),
                                        OtherCalculationFrequency: v.optional(
                                          v.pipe(
                                            v.strictObject({
                                              Code: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^\w{0,4}$/),
                                                    v.minCodePoints(0),
                                                    v.maxCodePoints(4),
                                                  ),
                                                  v.description(
                                                    'The four letter Mnemonic used within an XML file to identify a code',
                                                  ),
                                                ),
                                              ),
                                              Description: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(350),
                                                ),
                                                v.description(
                                                  'Description to describe the purpose of the code',
                                                ),
                                              ),
                                              Name: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(70),
                                                ),
                                                v.description('Long name associated with the code'),
                                              ),
                                            }),
                                            v.description(
                                              'Other calculation frequency which is not available in the standard code set.',
                                            ),
                                          ),
                                        ),
                                        OtherFeeRateType: v.optional(
                                          v.pipe(
                                            v.strictObject({
                                              Code: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^\w{0,4}$/),
                                                    v.minCodePoints(0),
                                                    v.maxCodePoints(4),
                                                  ),
                                                  v.description(
                                                    'The four letter Mnemonic used within an XML file to identify a code',
                                                  ),
                                                ),
                                              ),
                                              Description: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(350),
                                                ),
                                                v.description(
                                                  'Description to describe the purpose of the code',
                                                ),
                                              ),
                                              Name: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(70),
                                                ),
                                                v.description('Long name associated with the code'),
                                              ),
                                            }),
                                            v.description(
                                              'Other fee rate type code which is not available in the standard code set',
                                            ),
                                          ),
                                        ),
                                        OtherFeeType: v.optional(
                                          v.pipe(
                                            v.strictObject({
                                              Code: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^\w{0,4}$/),
                                                    v.minCodePoints(0),
                                                    v.maxCodePoints(4),
                                                  ),
                                                  v.description(
                                                    'The four letter Mnemonic used within an XML file to identify a code',
                                                  ),
                                                ),
                                              ),
                                              Description: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(350),
                                                ),
                                                v.description(
                                                  'Description to describe the purpose of the code',
                                                ),
                                              ),
                                              Name: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(70),
                                                ),
                                                v.description('Long name associated with the code'),
                                              ),
                                            }),
                                            v.description(
                                              'Other Fee type which is not available in the standard code set',
                                            ),
                                          ),
                                        ),
                                        OverdraftControlIndicator: v.optional(
                                          v.pipe(
                                            v.boolean(),
                                            v.description(
                                              'Specifies for the overdraft control feature/benefit',
                                            ),
                                          ),
                                        ),
                                        OverdraftFeeChargeCap: v.optional(
                                          v.pipe(
                                            v.strictObject({
                                              CappingPeriod: v.optional(
                                                v.pipe(
                                                  v.picklist([
                                                    'AcademicTerm',
                                                    'Day',
                                                    'Half Year',
                                                    'Month',
                                                    'Quarter',
                                                    'Week',
                                                    'Year',
                                                  ]),
                                                  v.description(
                                                    'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                                  ),
                                                ),
                                              ),
                                              FeeCapAmount: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                                  ),
                                                  v.description(
                                                    'Cap amount charged for a fee/charge',
                                                  ),
                                                ),
                                              ),
                                              FeeCapOccurrence: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.minValue(-3.4028234663852886e38),
                                                    v.maxValue(3.4028234663852886e38),
                                                  ),
                                                  v.description(
                                                    'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                                  ),
                                                ),
                                              ),
                                              FeeType: v.pipe(
                                                v.pipe(
                                                  v.array(
                                                    v.pipe(
                                                      v.picklist([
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
                                                      ]),
                                                      v.description('Overdraft fee type'),
                                                    ),
                                                  ),
                                                  v.minLength(1),
                                                ),
                                                v.description(
                                                  'Fee/charge type which is being capped',
                                                ),
                                              ),
                                              MinMaxType: v.pipe(
                                                v.picklist(['Minimum', 'Maximum']),
                                                v.description(
                                                  'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                                ),
                                              ),
                                              Notes: v.optional(
                                                v.pipe(
                                                  v.array(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.minCodePoints(1),
                                                        v.maxCodePoints(2000),
                                                      ),
                                                      v.description('maxLength 2000 text'),
                                                    ),
                                                  ),
                                                  v.description(
                                                    'Notes related to Overdraft fee charge cap',
                                                  ),
                                                ),
                                              ),
                                              OtherFeeType: v.optional(
                                                v.pipe(
                                                  v.array(
                                                    v.pipe(
                                                      v.object({
                                                        Code: v.optional(
                                                          v.pipe(
                                                            v.pipe(
                                                              v.string(),
                                                              v.regex(/^\w{0,4}$/),
                                                              v.minCodePoints(0),
                                                              v.maxCodePoints(4),
                                                            ),
                                                            v.description(
                                                              'The four letter Mnemonic used within an XML file to identify a code',
                                                            ),
                                                          ),
                                                        ),
                                                        Description: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(350),
                                                          ),
                                                          v.description(
                                                            'Description to describe the purpose of the code',
                                                          ),
                                                        ),
                                                        Name: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(70),
                                                          ),
                                                          v.description(
                                                            'Long name associated with the code',
                                                          ),
                                                        ),
                                                      }),
                                                      v.description(
                                                        'Other fee type code which is not available in the standard code set',
                                                      ),
                                                    ),
                                                  ),
                                                  v.description(
                                                    'Other fee type code which is not available in the standard code set',
                                                  ),
                                                ),
                                              ),
                                              OverdraftControlIndicator: v.optional(
                                                v.pipe(
                                                  v.boolean(),
                                                  v.description(
                                                    'Specifies for the overdraft control feature/benefit',
                                                  ),
                                                ),
                                              ),
                                            }),
                                            v.description(
                                              'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                            ),
                                          ),
                                        ),
                                      }),
                                      v.description('Details about the fees/charges'),
                                    ),
                                  ),
                                  v.minLength(1),
                                ),
                                v.description('Details about the fees/charges'),
                              ),
                            }),
                            v.description('Overdraft fees and charges details'),
                          ),
                        ),
                        v.description('Overdraft fees and charges details'),
                      ),
                    ),
                    OverdraftTierBand: v.pipe(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              BankGuaranteedIndicator: v.optional(
                                v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Indicates that a bank provides the overdraft limit up to TierValueMIn to all customers automatically',
                                  ),
                                ),
                              ),
                              EAR: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
                                  v.description(
                                    'EAR means Effective Annual Rate and/or Equivalent Annual Rate (frequently\nused interchangeably), being the actual annual interest rate of an Overdraft.',
                                  ),
                                ),
                              ),
                              Identification: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                                  v.description(
                                    'Unique and unambiguous identification of a  Tier Band for a overdraft.',
                                  ),
                                ),
                              ),
                              Notes: v.optional(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                                      v.description('maxLength 2000 text'),
                                    ),
                                  ),
                                  v.description(
                                    'Optional additional notes to supplement the Tier/band details',
                                  ),
                                ),
                              ),
                              OverdraftFeesCharges: v.optional(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.object({
                                        OverdraftFeeChargeCap: v.optional(
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.object({
                                                  CappingPeriod: v.optional(
                                                    v.pipe(
                                                      v.picklist([
                                                        'AcademicTerm',
                                                        'Day',
                                                        'Half Year',
                                                        'Month',
                                                        'Quarter',
                                                        'Week',
                                                        'Year',
                                                      ]),
                                                      v.description(
                                                        'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                                      ),
                                                    ),
                                                  ),
                                                  FeeCapAmount: v.optional(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(
                                                          /^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/,
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Cap amount charged for a fee/charge',
                                                      ),
                                                    ),
                                                  ),
                                                  FeeCapOccurrence: v.optional(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.number(),
                                                        v.minValue(-3.4028234663852886e38),
                                                        v.maxValue(3.4028234663852886e38),
                                                      ),
                                                      v.description(
                                                        'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                                      ),
                                                    ),
                                                  ),
                                                  FeeType: v.pipe(
                                                    v.pipe(
                                                      v.array(
                                                        v.pipe(
                                                          v.picklist([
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
                                                          ]),
                                                          v.description('Overdraft fee type'),
                                                        ),
                                                      ),
                                                      v.minLength(1),
                                                    ),
                                                    v.description(
                                                      'Fee/charge type which is being capped',
                                                    ),
                                                  ),
                                                  MinMaxType: v.pipe(
                                                    v.picklist(['Minimum', 'Maximum']),
                                                    v.description(
                                                      'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                                    ),
                                                  ),
                                                  Notes: v.optional(
                                                    v.pipe(
                                                      v.array(
                                                        v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(2000),
                                                          ),
                                                          v.description('maxLength 2000 text'),
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Notes related to Overdraft fee charge cap',
                                                      ),
                                                    ),
                                                  ),
                                                  OtherFeeType: v.optional(
                                                    v.pipe(
                                                      v.array(
                                                        v.pipe(
                                                          v.object({
                                                            Code: v.optional(
                                                              v.pipe(
                                                                v.pipe(
                                                                  v.string(),
                                                                  v.regex(/^\w{0,4}$/),
                                                                  v.minCodePoints(0),
                                                                  v.maxCodePoints(4),
                                                                ),
                                                                v.description(
                                                                  'The four letter Mnemonic used within an XML file to identify a code',
                                                                ),
                                                              ),
                                                            ),
                                                            Description: v.pipe(
                                                              v.pipe(
                                                                v.string(),
                                                                v.minCodePoints(1),
                                                                v.maxCodePoints(350),
                                                              ),
                                                              v.description(
                                                                'Description to describe the purpose of the code',
                                                              ),
                                                            ),
                                                            Name: v.pipe(
                                                              v.pipe(
                                                                v.string(),
                                                                v.minCodePoints(1),
                                                                v.maxCodePoints(70),
                                                              ),
                                                              v.description(
                                                                'Long name associated with the code',
                                                              ),
                                                            ),
                                                          }),
                                                          v.description(
                                                            'Other fee type code which is not available in the standard code set',
                                                          ),
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Other fee type code which is not available in the standard code set',
                                                      ),
                                                    ),
                                                  ),
                                                  OverdraftControlIndicator: v.optional(
                                                    v.pipe(
                                                      v.boolean(),
                                                      v.description(
                                                        'Specifies for the overdraft control feature/benefit',
                                                      ),
                                                    ),
                                                  ),
                                                }),
                                                v.description(
                                                  'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                                ),
                                              ),
                                            ),
                                            v.description(
                                              'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                            ),
                                          ),
                                        ),
                                        OverdraftFeeChargeDetail: v.pipe(
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.object({
                                                  ApplicationFrequency: v.pipe(
                                                    v.picklist([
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
                                                    ]),
                                                    v.description(
                                                      'Frequency at which the overdraft charge is applied to the account',
                                                    ),
                                                  ),
                                                  CalculationFrequency: v.optional(
                                                    v.pipe(
                                                      v.picklist([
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
                                                      ]),
                                                      v.description(
                                                        'How often is the overdraft fee/charge calculated for the account.',
                                                      ),
                                                    ),
                                                  ),
                                                  FeeAmount: v.optional(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(
                                                          /^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/,
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                                                      ),
                                                    ),
                                                  ),
                                                  FeeRate: v.optional(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                                                      ),
                                                      v.description(
                                                        'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                                      ),
                                                    ),
                                                  ),
                                                  FeeRateType: v.optional(
                                                    v.pipe(
                                                      v.picklist([
                                                        'LinkedBaseRate',
                                                        'Gross',
                                                        'Net',
                                                        'Other',
                                                      ]),
                                                      v.description(
                                                        'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                                      ),
                                                    ),
                                                  ),
                                                  FeeType: v.pipe(
                                                    v.picklist([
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
                                                    ]),
                                                    v.description('Overdraft fee type'),
                                                  ),
                                                  IncrementalBorrowingAmount: v.optional(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(
                                                          /^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/,
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                                                      ),
                                                    ),
                                                  ),
                                                  Notes: v.optional(
                                                    v.pipe(
                                                      v.array(
                                                        v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(2000),
                                                          ),
                                                          v.description('maxLength 2000 text'),
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                                      ),
                                                    ),
                                                  ),
                                                  OtherApplicationFrequency: v.optional(
                                                    v.pipe(
                                                      v.strictObject({
                                                        Code: v.optional(
                                                          v.pipe(
                                                            v.pipe(
                                                              v.string(),
                                                              v.regex(/^\w{0,4}$/),
                                                              v.minCodePoints(0),
                                                              v.maxCodePoints(4),
                                                            ),
                                                            v.description(
                                                              'The four letter Mnemonic used within an XML file to identify a code',
                                                            ),
                                                          ),
                                                        ),
                                                        Description: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(350),
                                                          ),
                                                          v.description(
                                                            'Description to describe the purpose of the code',
                                                          ),
                                                        ),
                                                        Name: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(70),
                                                          ),
                                                          v.description(
                                                            'Long name associated with the code',
                                                          ),
                                                        ),
                                                      }),
                                                      v.description(
                                                        'Other application frequencies that are not available in the standard code list',
                                                      ),
                                                    ),
                                                  ),
                                                  OtherCalculationFrequency: v.optional(
                                                    v.pipe(
                                                      v.strictObject({
                                                        Code: v.optional(
                                                          v.pipe(
                                                            v.pipe(
                                                              v.string(),
                                                              v.regex(/^\w{0,4}$/),
                                                              v.minCodePoints(0),
                                                              v.maxCodePoints(4),
                                                            ),
                                                            v.description(
                                                              'The four letter Mnemonic used within an XML file to identify a code',
                                                            ),
                                                          ),
                                                        ),
                                                        Description: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(350),
                                                          ),
                                                          v.description(
                                                            'Description to describe the purpose of the code',
                                                          ),
                                                        ),
                                                        Name: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(70),
                                                          ),
                                                          v.description(
                                                            'Long name associated with the code',
                                                          ),
                                                        ),
                                                      }),
                                                      v.description(
                                                        'Other calculation frequency which is not available in the standard code set.',
                                                      ),
                                                    ),
                                                  ),
                                                  OtherFeeRateType: v.optional(
                                                    v.pipe(
                                                      v.strictObject({
                                                        Code: v.optional(
                                                          v.pipe(
                                                            v.pipe(
                                                              v.string(),
                                                              v.regex(/^\w{0,4}$/),
                                                              v.minCodePoints(0),
                                                              v.maxCodePoints(4),
                                                            ),
                                                            v.description(
                                                              'The four letter Mnemonic used within an XML file to identify a code',
                                                            ),
                                                          ),
                                                        ),
                                                        Description: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(350),
                                                          ),
                                                          v.description(
                                                            'Description to describe the purpose of the code',
                                                          ),
                                                        ),
                                                        Name: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(70),
                                                          ),
                                                          v.description(
                                                            'Long name associated with the code',
                                                          ),
                                                        ),
                                                      }),
                                                      v.description(
                                                        'Other fee rate type code which is not available in the standard code set',
                                                      ),
                                                    ),
                                                  ),
                                                  OtherFeeType: v.optional(
                                                    v.pipe(
                                                      v.strictObject({
                                                        Code: v.optional(
                                                          v.pipe(
                                                            v.pipe(
                                                              v.string(),
                                                              v.regex(/^\w{0,4}$/),
                                                              v.minCodePoints(0),
                                                              v.maxCodePoints(4),
                                                            ),
                                                            v.description(
                                                              'The four letter Mnemonic used within an XML file to identify a code',
                                                            ),
                                                          ),
                                                        ),
                                                        Description: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(350),
                                                          ),
                                                          v.description(
                                                            'Description to describe the purpose of the code',
                                                          ),
                                                        ),
                                                        Name: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(70),
                                                          ),
                                                          v.description(
                                                            'Long name associated with the code',
                                                          ),
                                                        ),
                                                      }),
                                                      v.description(
                                                        'Other Fee type which is not available in the standard code set',
                                                      ),
                                                    ),
                                                  ),
                                                  OverdraftControlIndicator: v.optional(
                                                    v.pipe(
                                                      v.boolean(),
                                                      v.description(
                                                        'Specifies for the overdraft control feature/benefit',
                                                      ),
                                                    ),
                                                  ),
                                                  OverdraftFeeChargeCap: v.optional(
                                                    v.pipe(
                                                      v.strictObject({
                                                        CappingPeriod: v.optional(
                                                          v.pipe(
                                                            v.picklist([
                                                              'AcademicTerm',
                                                              'Day',
                                                              'Half Year',
                                                              'Month',
                                                              'Quarter',
                                                              'Week',
                                                              'Year',
                                                            ]),
                                                            v.description(
                                                              'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                                            ),
                                                          ),
                                                        ),
                                                        FeeCapAmount: v.optional(
                                                          v.pipe(
                                                            v.pipe(
                                                              v.string(),
                                                              v.regex(
                                                                /^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/,
                                                              ),
                                                            ),
                                                            v.description(
                                                              'Cap amount charged for a fee/charge',
                                                            ),
                                                          ),
                                                        ),
                                                        FeeCapOccurrence: v.optional(
                                                          v.pipe(
                                                            v.pipe(
                                                              v.number(),
                                                              v.minValue(-3.4028234663852886e38),
                                                              v.maxValue(3.4028234663852886e38),
                                                            ),
                                                            v.description(
                                                              'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                                            ),
                                                          ),
                                                        ),
                                                        FeeType: v.pipe(
                                                          v.pipe(
                                                            v.array(
                                                              v.pipe(
                                                                v.picklist([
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
                                                                ]),
                                                                v.description('Overdraft fee type'),
                                                              ),
                                                            ),
                                                            v.minLength(1),
                                                          ),
                                                          v.description(
                                                            'Fee/charge type which is being capped',
                                                          ),
                                                        ),
                                                        MinMaxType: v.pipe(
                                                          v.picklist(['Minimum', 'Maximum']),
                                                          v.description(
                                                            'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                                          ),
                                                        ),
                                                        Notes: v.optional(
                                                          v.pipe(
                                                            v.array(
                                                              v.pipe(
                                                                v.pipe(
                                                                  v.string(),
                                                                  v.minCodePoints(1),
                                                                  v.maxCodePoints(2000),
                                                                ),
                                                                v.description(
                                                                  'maxLength 2000 text',
                                                                ),
                                                              ),
                                                            ),
                                                            v.description(
                                                              'Notes related to Overdraft fee charge cap',
                                                            ),
                                                          ),
                                                        ),
                                                        OtherFeeType: v.optional(
                                                          v.pipe(
                                                            v.array(
                                                              v.pipe(
                                                                v.object({
                                                                  Code: v.optional(
                                                                    v.pipe(
                                                                      v.pipe(
                                                                        v.string(),
                                                                        v.regex(/^\w{0,4}$/),
                                                                        v.minCodePoints(0),
                                                                        v.maxCodePoints(4),
                                                                      ),
                                                                      v.description(
                                                                        'The four letter Mnemonic used within an XML file to identify a code',
                                                                      ),
                                                                    ),
                                                                  ),
                                                                  Description: v.pipe(
                                                                    v.pipe(
                                                                      v.string(),
                                                                      v.minCodePoints(1),
                                                                      v.maxCodePoints(350),
                                                                    ),
                                                                    v.description(
                                                                      'Description to describe the purpose of the code',
                                                                    ),
                                                                  ),
                                                                  Name: v.pipe(
                                                                    v.pipe(
                                                                      v.string(),
                                                                      v.minCodePoints(1),
                                                                      v.maxCodePoints(70),
                                                                    ),
                                                                    v.description(
                                                                      'Long name associated with the code',
                                                                    ),
                                                                  ),
                                                                }),
                                                                v.description(
                                                                  'Other fee type code which is not available in the standard code set',
                                                                ),
                                                              ),
                                                            ),
                                                            v.description(
                                                              'Other fee type code which is not available in the standard code set',
                                                            ),
                                                          ),
                                                        ),
                                                        OverdraftControlIndicator: v.optional(
                                                          v.pipe(
                                                            v.boolean(),
                                                            v.description(
                                                              'Specifies for the overdraft control feature/benefit',
                                                            ),
                                                          ),
                                                        ),
                                                      }),
                                                      v.description(
                                                        'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                                      ),
                                                    ),
                                                  ),
                                                }),
                                                v.description('Details about the fees/charges'),
                                              ),
                                            ),
                                            v.minLength(1),
                                          ),
                                          v.description('Details about the fees/charges'),
                                        ),
                                      }),
                                      v.description('Overdraft fees and charges'),
                                    ),
                                  ),
                                  v.description('Overdraft fees and charges'),
                                ),
                              ),
                              OverdraftInterestChargingCoverage: v.optional(
                                v.pipe(
                                  v.picklist(['Tiered', 'Whole']),
                                  v.description(
                                    'Interest charged on whole amount or tiered/banded',
                                  ),
                                ),
                              ),
                              RepresentativeAPR: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
                                  v.description(
                                    'An annual percentage rate (APR) is the annual rate charged for borrowing or earned through an investment. APR is expressed as a percentage that represents the actual yearly cost of funds over the term of a loan. This includes any fees or additional costs associated with the transaction but does not take compounding into account.',
                                  ),
                                ),
                              ),
                              TierValueMax: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                                  v.description('Maximum value of Overdraft Tier/Band'),
                                ),
                              ),
                              TierValueMin: v.pipe(
                                v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                                v.description('Minimum value of Overdraft Tier/Band'),
                              ),
                            }),
                            v.description('Provides overdraft details for a specific tier or band'),
                          ),
                        ),
                        v.minLength(1),
                      ),
                      v.description('Provides overdraft details for a specific tier or band'),
                    ),
                    OverdraftType: v.optional(
                      v.pipe(
                        v.picklist(['Committed', 'OnDemand', 'Other']),
                        v.description(
                          "An overdraft can either be 'committed' which means that the facility cannot be withdrawn without reasonable notification before it's agreed end date, or 'on demand' which means that the financial institution can demand repayment at any point in time.",
                        ),
                      ),
                    ),
                    TierBandMethod: v.pipe(
                      v.picklist(['Tiered', 'Whole', 'Banded']),
                      v.description(
                        "The methodology of how overdraft is charged. It can be:\n'Whole'  Where the same charge/rate is applied to the entirety of the overdraft balance (where charges are applicable). \n'Tiered' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount tiers defined by the lending financial organisation\n'Banded' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount bands defined by a government organisation.",
                      ),
                    ),
                  }),
                  v.description('Tier band set details'),
                ),
              ),
              v.minLength(1),
            ),
            v.description('Tier band set details'),
          ),
        }),
        v.description('Details about Overdraft rates, fees & charges'),
      ),
      ProductDetails: v.partial(
        v.strictObject({
          MonthlyMaximumCharge: v.pipe(
            v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
            v.description(
              'The maximum relevant charges that could accrue as defined fully in Part 7 of the CMA order',
            ),
          ),
          Notes: v.pipe(
            v.array(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                v.description('maxLength 2000 text'),
              ),
            ),
            v.description('Optional additional notes to supplement the Core product details'),
          ),
          Segment: v.pipe(
            v.array(
              v.pipe(
                v.picklist([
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
                ]),
                v.description(
                  'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\n\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to PCA products, they are segmented in relation to different markets that they wish to focus on. ',
                ),
              ),
            ),
            v.description(
              'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\n\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to PCA products, they are segmented in relation to different markets that they wish to focus on. ',
            ),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'OBPCAData1' }),
)

export type OBPCAData1 = v.InferOutput<typeof OBPCAData1Schema>

export const PhoneNumber1Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/\+[0-9]{1,3}-[0-9()+\-]{1,30}/)),
    v.description(
      'Collection of information that identifies a mobile phone number, as defined by telecom services.',
    ),
  ),
  v.metadata({ ref: 'PhoneNumber_1' }),
)

export type PhoneNumber1 = v.InferOutput<typeof PhoneNumber1Schema>

export const PartyIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
    v.description(
      'A unique and immutable identifier used to identify the customer resource. This identifier has no meaning to the account owner.',
    ),
  ),
  v.metadata({ ref: 'PartyId' }),
)

export type PartyId = v.InferOutput<typeof PartyIdSchema>

export const PartyNumberSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
    v.description('Number assigned by an agent to identify its customer.'),
  ),
  v.metadata({ ref: 'PartyNumber' }),
)

export type PartyNumber = v.InferOutput<typeof PartyNumberSchema>

export const PhoneNumber0Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/\+[0-9]{1,3}-[0-9()+\-]{1,30}/)),
    v.description(
      'Collection of information that identifies a phone number, as defined by telecom services.',
    ),
  ),
  v.metadata({ ref: 'PhoneNumber_0' }),
)

export type PhoneNumber0 = v.InferOutput<typeof PhoneNumber0Schema>

export const OBPartyRelationships1Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Account: v.pipe(
          v.object({
            Id: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
              v.description(
                'Unique identification as assigned by the ASPSP to uniquely identify the related resource.',
              ),
            ),
            Related: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description('Absolute URI to the related resource.'),
            ),
          }),
          v.description('Relationship to the Account resource.'),
        ),
      }),
    ),
    v.description("The Party's relationships with other resources."),
  ),
  v.metadata({ ref: 'OBPartyRelationships1' }),
)

export type OBPartyRelationships1 = v.InferOutput<typeof OBPartyRelationships1Schema>

export const OBParty2Schema = v.pipe(
  v.strictObject({
    AccountRole: v.optional(OBExternalAccountRole1CodeSchema),
    Address: v.optional(
      v.array(
        v.pipe(
          v.object({
            AddressLine: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                    v.description(
                      'Information that locates and identifies a specific address, as defined by postal services, that is presented in free format text.',
                    ),
                  ),
                ),
                v.minLength(0),
                v.maxLength(5),
              ),
            ),
            AddressType: v.optional(OBAddressTypeCodeSchema),
            BuildingNumber: v.optional(BuildingNumberSchema),
            Country: CountryCodeSchema,
            CountrySubDivision: v.optional(CountrySubDivisionSchema),
            PostCode: v.optional(PostCodeSchema),
            StreetName: v.optional(StreetNameSchema),
            TownName: v.optional(TownNameSchema),
          }),
          v.description('Postal address of a party.'),
        ),
      ),
    ),
    BeneficialOwnership: v.optional(v.boolean()),
    EmailAddress: v.optional(EmailAddressSchema),
    FullLegalName: v.optional(FullLegalNameSchema),
    LegalStructure: v.optional(OBExternalLegalStructureType1CodeSchema),
    Mobile: v.optional(PhoneNumber1Schema),
    Name: v.optional(Name3Schema),
    PartyId: PartyIdSchema,
    PartyNumber: v.optional(PartyNumberSchema),
    PartyType: v.optional(OBExternalPartyType1CodeSchema),
    Phone: v.optional(PhoneNumber0Schema),
    Relationships: v.optional(OBPartyRelationships1Schema),
  }),
  v.metadata({ ref: 'OBParty2' }),
)

export type OBParty2 = v.InferOutput<typeof OBParty2Schema>

export const OBRate10Schema = v.pipe(
  v.pipe(
    v.number(),
    v.description(
      'Rate charged for Statement Fee (where it is charged in terms of a rate rather than an amount)',
    ),
  ),
  v.metadata({ ref: 'OBRate1_0' }),
)

export type OBRate10 = v.InferOutput<typeof OBRate10Schema>

export const OBRate11Schema = v.pipe(
  v.pipe(
    v.number(),
    v.description(
      'field representing a percentage (e.g. 0.05 represents 5% and 0.9525 represents 95.25%). Note the number of decimal places may vary.',
    ),
  ),
  v.metadata({ ref: 'OBRate1_1' }),
)

export type OBRate11 = v.InferOutput<typeof OBRate11Schema>

export const OBReadAccount6Schema = v.pipe(
  v.strictObject({
    Data: v.partial(v.object({ Account: v.array(OBAccount6Schema) })),
    Links: v.optional(LinksSchema),
    Meta: v.optional(MetaSchema),
  }),
  v.metadata({ ref: 'OBReadAccount6' }),
)

export type OBReadAccount6 = v.InferOutput<typeof OBReadAccount6Schema>

export const OBReadBalance1Schema = v.pipe(
  v.strictObject({
    Data: v.object({
      Balance: v.pipe(
        v.array(
          v.pipe(
            v.object({
              AccountId: AccountIdSchema,
              Amount: v.pipe(
                v.object({
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCode1Schema,
                }),
                v.description('Amount of money of the cash balance.'),
              ),
              CreditDebitIndicator: OBCreditDebitCode2Schema,
              CreditLine: v.optional(
                v.array(
                  v.pipe(
                    v.object({
                      Amount: v.optional(
                        v.pipe(
                          v.object({
                            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                            Currency: ActiveOrHistoricCurrencyCode1Schema,
                          }),
                          v.description('Amount of money of the credit line.'),
                        ),
                      ),
                      Included: v.pipe(
                        v.boolean(),
                        v.description(
                          'Indicates whether or not the credit line is included in the balance of the account.\nUsage: If not present, credit line is not included in the balance amount of the account.',
                        ),
                      ),
                      Type: v.optional(
                        v.pipe(
                          v.picklist([
                            'Available',
                            'Credit',
                            'Emergency',
                            'Pre-Agreed',
                            'Temporary',
                          ]),
                          v.description('Limit type, in a coded form.'),
                        ),
                      ),
                    }),
                    v.description('Set of elements used to provide details on the credit line.'),
                  ),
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
                  'Indicates the date (and time) of the balance.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                ),
              ),
              Type: OBBalanceType1CodeSchema,
            }),
            v.description('Set of elements used to define the balance details.'),
          ),
        ),
        v.minLength(1),
      ),
    }),
    Links: v.optional(LinksSchema),
    Meta: v.optional(MetaSchema),
  }),
  v.metadata({ ref: 'OBReadBalance1' }),
)

export type OBReadBalance1 = v.InferOutput<typeof OBReadBalance1Schema>

export const OBReadBeneficiary5Schema = v.pipe(
  v.strictObject({
    Data: v.partial(v.object({ Beneficiary: v.array(OBBeneficiary5Schema) })),
    Links: v.optional(LinksSchema),
    Meta: v.optional(MetaSchema),
  }),
  v.metadata({ ref: 'OBReadBeneficiary5' }),
)

export type OBReadBeneficiary5 = v.InferOutput<typeof OBReadBeneficiary5Schema>

export const OBRisk2Schema = v.pipe(
  v.pipe(
    v.partial(v.strictObject({})),
    v.description(
      'The Risk section is sent by the initiating party to the ASPSP. It is used to specify additional details for risk scoring for Account Info.',
    ),
  ),
  v.metadata({ ref: 'OBRisk2' }),
)

export type OBRisk2 = v.InferOutput<typeof OBRisk2Schema>

export const OBReadConsent1Schema = v.pipe(
  v.strictObject({
    Data: v.object({
      ExpirationDateTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Specified date and time the permissions will expire.\nIf this is not populated, the permissions will be open ended.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          ),
        ),
      ),
      Permissions: v.pipe(
        v.array(
          v.pipe(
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
          ),
        ),
        v.minLength(1),
      ),
      TransactionFromDateTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Specified start date and time for the transaction query period.\nIf this is not populated, the start date will be open ended, and data will be returned from the earliest available transaction.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          ),
        ),
      ),
      TransactionToDateTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Specified end date and time for the transaction query period.\nIf this is not populated, the end date will be open ended, and data will be returned to the latest available transaction.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          ),
        ),
      ),
    }),
    Risk: OBRisk2Schema,
  }),
  v.metadata({ ref: 'OBReadConsent1' }),
)

export type OBReadConsent1 = v.InferOutput<typeof OBReadConsent1Schema>

export const OBReadConsentResponse1Schema = v.pipe(
  v.strictObject({
    Data: v.object({
      ConsentId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description(
          'Unique identification as assigned to identify the account access consent resource.',
        ),
      ),
      CreationDateTime: CreationDateTimeSchema,
      ExpirationDateTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Specified date and time the permissions will expire.\nIf this is not populated, the permissions will be open ended.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          ),
        ),
      ),
      Permissions: v.pipe(
        v.array(
          v.pipe(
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
          ),
        ),
        v.minLength(1),
      ),
      Status: v.pipe(
        v.picklist(['Authorised', 'AwaitingAuthorisation', 'Rejected', 'Revoked']),
        v.description('Specifies the status of consent resource in code form.'),
      ),
      StatusUpdateDateTime: StatusUpdateDateTimeSchema,
      TransactionFromDateTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Specified start date and time for the transaction query period.\nIf this is not populated, the start date will be open ended, and data will be returned from the earliest available transaction.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          ),
        ),
      ),
      TransactionToDateTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Specified end date and time for the transaction query period.\nIf this is not populated, the end date will be open ended, and data will be returned to the latest available transaction.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          ),
        ),
      ),
    }),
    Links: v.optional(LinksSchema),
    Meta: v.optional(MetaSchema),
    Risk: OBRisk2Schema,
  }),
  v.metadata({ ref: 'OBReadConsentResponse1' }),
)

export type OBReadConsentResponse1 = v.InferOutput<typeof OBReadConsentResponse1Schema>

export const StartDateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'Date and time at which the statement period starts.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
  ),
  v.metadata({ ref: 'StartDateTime' }),
)

export type StartDateTime = v.InferOutput<typeof StartDateTimeSchema>

export const StatementIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
    v.description(
      'Unique identifier for the statement resource within an servicing institution. This identifier is both unique and immutable.',
    ),
  ),
  v.metadata({ ref: 'StatementId' }),
)

export type StatementId = v.InferOutput<typeof StatementIdSchema>

export const RateSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
    v.description('Rate associated with the statement rate type.'),
  ),
  v.metadata({ ref: 'Rate' }),
)

export type Rate = v.InferOutput<typeof RateSchema>

export const StatementReferenceSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
    v.description(
      'Unique reference for the statement. This reference may be optionally populated if available.',
    ),
  ),
  v.metadata({ ref: 'StatementReference' }),
)

export type StatementReference = v.InferOutput<typeof StatementReferenceSchema>

export const ValueSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
    v.description('Value associated with the statement value type.'),
  ),
  v.metadata({ ref: 'Value' }),
)

export type Value = v.InferOutput<typeof ValueSchema>

export const OBStatement2Schema = v.pipe(
  v.pipe(
    v.strictObject({
      AccountId: AccountIdSchema,
      CreationDateTime: CreationDateTimeSchema,
      EndDateTime: EndDateTimeSchema,
      StartDateTime: StartDateTimeSchema,
      StatementAmount: v.optional(
        v.array(
          v.pipe(
            v.object({
              Amount: OBActiveOrHistoricCurrencyAndAmount8Schema,
              CreditDebitIndicator: OBCreditDebitCode0Schema,
              Type: OBExternalStatementAmountType1CodeSchema,
            }),
            v.description(
              'Set of elements used to provide details of a generic amount for the statement resource.',
            ),
          ),
        ),
      ),
      StatementBenefit: v.optional(
        v.array(
          v.pipe(
            v.object({
              Amount: OBActiveOrHistoricCurrencyAndAmount5Schema,
              Type: OBExternalStatementBenefitType1CodeSchema,
            }),
            v.description(
              'Set of elements used to provide details of a benefit or reward amount for the statement resource.',
            ),
          ),
        ),
      ),
      StatementDateTime: v.optional(
        v.array(
          v.pipe(
            v.object({
              DateTime: DateTimeSchema,
              Type: OBExternalStatementDateTimeType1CodeSchema,
            }),
            v.description(
              'Set of elements used to provide details of a generic date time for the statement resource.',
            ),
          ),
        ),
      ),
      StatementDescription: v.optional(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
            v.description('Other descriptions that may be available for the statement resource.'),
          ),
        ),
      ),
      StatementFee: v.optional(
        v.array(
          v.pipe(
            v.object({
              Amount: OBActiveOrHistoricCurrencyAndAmount6Schema,
              CreditDebitIndicator: OBCreditDebitCode0Schema,
              Description: v.optional(Description1Schema),
              Frequency: v.optional(OBExternalStatementFeeFrequency1CodeSchema),
              Rate: v.optional(OBRate10Schema),
              RateType: v.optional(OBExternalStatementFeeRateType1CodeSchema),
              Type: OBExternalStatementFeeType1CodeSchema,
            }),
            v.description(
              'Set of elements used to provide details of a fee for the statement resource.',
            ),
          ),
        ),
      ),
      StatementId: v.optional(StatementIdSchema),
      StatementInterest: v.optional(
        v.array(
          v.pipe(
            v.object({
              Amount: OBActiveOrHistoricCurrencyAndAmount7Schema,
              CreditDebitIndicator: OBCreditDebitCode0Schema,
              Description: v.optional(Description2Schema),
              Frequency: v.optional(OBExternalStatementInterestFrequency1CodeSchema),
              Rate: v.optional(OBRate11Schema),
              RateType: v.optional(OBExternalStatementInterestRateType1CodeSchema),
              Type: OBExternalStatementInterestType1CodeSchema,
            }),
            v.description(
              'Set of elements used to provide details of a generic interest amount related to the statement resource.',
            ),
          ),
        ),
      ),
      StatementRate: v.optional(
        v.array(
          v.pipe(
            v.object({ Rate: RateSchema, Type: OBExternalStatementRateType1CodeSchema }),
            v.description(
              'Set of elements used to provide details of a generic rate related to the statement resource.',
            ),
          ),
        ),
      ),
      StatementReference: v.optional(StatementReferenceSchema),
      StatementValue: v.optional(
        v.array(
          v.pipe(
            v.object({ Type: OBExternalStatementValueType1CodeSchema, Value: ValueSchema }),
            v.description(
              'Set of elements used to provide details of a generic number value related to the statement resource.',
            ),
          ),
        ),
      ),
      Type: OBExternalStatementType1CodeSchema,
    }),
    v.description('Provides further details on a statement resource.'),
  ),
  v.metadata({ ref: 'OBStatement2' }),
)

export type OBStatement2 = v.InferOutput<typeof OBStatement2Schema>

export const OBReadDataStatement2Schema = v.pipe(
  v.partial(v.strictObject({ Statement: v.array(OBStatement2Schema) })),
  v.metadata({ ref: 'OBReadDataStatement2' }),
)

export type OBReadDataStatement2 = v.InferOutput<typeof OBReadDataStatement2Schema>

export const OBTransactionCashBalanceSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Amount: v.pipe(
        v.object({
          Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
          Currency: ActiveOrHistoricCurrencyCode1Schema,
        }),
        v.description(
          'Amount of money of the cash balance after a transaction entry is applied to the account..',
        ),
      ),
      CreditDebitIndicator: OBCreditDebitCode2Schema,
      Type: OBBalanceType1CodeSchema,
    }),
    v.description(
      'Set of elements used to define the balance as a numerical representation of the net increases and decreases in an account after a transaction entry is applied to the account.',
    ),
  ),
  v.metadata({ ref: 'OBTransactionCashBalance' }),
)

export type OBTransactionCashBalance = v.InferOutput<typeof OBTransactionCashBalanceSchema>

export const OBTransactionCardInstrument1Schema = v.pipe(
  v.pipe(
    v.strictObject({
      AuthorisationType: v.optional(
        v.pipe(
          v.picklist(['ConsumerDevice', 'Contactless', 'None', 'PIN']),
          v.description('The card authorisation type.'),
        ),
      ),
      CardSchemeName: v.pipe(
        v.picklist(['AmericanExpress', 'Diners', 'Discover', 'MasterCard', 'VISA']),
        v.description('Name of the card scheme.'),
      ),
      Identification: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(34)),
          v.description(
            'Identification assigned by an institution to identify the card instrument used in the transaction. This identification is known by the account owner, and may be masked.',
          ),
        ),
      ),
      Name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
          v.description('Name of the cardholder using the card instrument.'),
        ),
      ),
    }),
    v.description('Set of elements to describe the card instrument used in the transaction.'),
  ),
  v.metadata({ ref: 'OBTransactionCardInstrument1' }),
)

export type OBTransactionCardInstrument1 = v.InferOutput<typeof OBTransactionCardInstrument1Schema>

export const ProprietaryBankTransactionCodeStructure1Schema = v.pipe(
  v.pipe(
    v.strictObject({
      Code: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
        v.description('Proprietary bank transaction code to identify the underlying transaction.'),
      ),
      Issuer: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description('Identification of the issuer of the proprietary bank transaction code.'),
        ),
      ),
    }),
    v.description('Set of elements to fully identify a proprietary bank transaction code.'),
  ),
  v.metadata({ ref: 'ProprietaryBankTransactionCodeStructure1' }),
)

export type ProprietaryBankTransactionCodeStructure1 = v.InferOutput<
  typeof ProprietaryBankTransactionCodeStructure1Schema
>

export const TransactionIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(210)),
    v.description(
      'Unique identifier for the transaction within an servicing institution. This identifier is both unique and immutable.',
    ),
  ),
  v.metadata({ ref: 'TransactionId' }),
)

export type TransactionId = v.InferOutput<typeof TransactionIdSchema>

export const TransactionInformationSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
    v.description(
      'Further details of the transaction. \nThis is the transaction narrative, which is unstructured text.',
    ),
  ),
  v.metadata({ ref: 'TransactionInformation' }),
)

export type TransactionInformation = v.InferOutput<typeof TransactionInformationSchema>

export const OBTransactionMutability1CodeSchema = v.pipe(
  v.pipe(
    v.picklist(['Mutable', 'Immutable']),
    v.description('Specifies the Mutability of the Transaction record.'),
  ),
  v.metadata({ ref: 'OBTransactionMutability1Code' }),
)

export type OBTransactionMutability1Code = v.InferOutput<typeof OBTransactionMutability1CodeSchema>

export const TransactionReferenceSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(210)),
    v.description(
      'Unique reference for the transaction. This reference is optionally populated, and may as an example be the FPID in the Faster Payments context.',
    ),
  ),
  v.metadata({ ref: 'TransactionReference' }),
)

export type TransactionReference = v.InferOutput<typeof TransactionReferenceSchema>

export const ValueDateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'Date and time at which assets become available to the account owner in case of a credit entry, or cease to be available to the account owner in case of a debit transaction entry.\nUsage: If transaction entry status is pending and value date is present, then the value date refers to an expected/requested value date.\nFor transaction entries subject to availability/float and for which availability information is provided, the value date must not be used. In this case the availability component identifies the number of availability days.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
  ),
  v.metadata({ ref: 'ValueDateTime' }),
)

export type ValueDateTime = v.InferOutput<typeof ValueDateTimeSchema>

export const OBTransaction6Schema = v.pipe(
  v.pipe(
    v.strictObject({
      AccountId: AccountIdSchema,
      AddressLine: v.optional(AddressLineSchema),
      Amount: OBActiveOrHistoricCurrencyAndAmount9Schema,
      Balance: v.optional(OBTransactionCashBalanceSchema),
      BankTransactionCode: v.optional(OBBankTransactionCodeStructure1Schema),
      BookingDateTime: BookingDateTimeSchema,
      CardInstrument: v.optional(OBTransactionCardInstrument1Schema),
      ChargeAmount: v.optional(OBActiveOrHistoricCurrencyAndAmount10Schema),
      CreditDebitIndicator: OBCreditDebitCode1Schema,
      CreditorAccount: v.optional(OBCashAccount60Schema),
      CreditorAgent: v.optional(OBBranchAndFinancialInstitutionIdentification61Schema),
      CurrencyExchange: v.optional(OBCurrencyExchange5Schema),
      DebtorAccount: v.optional(OBCashAccount61Schema),
      DebtorAgent: v.optional(OBBranchAndFinancialInstitutionIdentification62Schema),
      MerchantDetails: v.optional(OBMerchantDetails1Schema),
      ProprietaryBankTransactionCode: v.optional(ProprietaryBankTransactionCodeStructure1Schema),
      StatementReference: v.optional(v.array(StatementReferenceSchema)),
      Status: OBEntryStatus1CodeSchema,
      SupplementaryData: v.optional(OBSupplementaryData1Schema),
      TransactionId: v.optional(TransactionIdSchema),
      TransactionInformation: v.optional(TransactionInformationSchema),
      TransactionMutability: v.optional(OBTransactionMutability1CodeSchema),
      TransactionReference: v.optional(TransactionReferenceSchema),
      ValueDateTime: v.optional(ValueDateTimeSchema),
    }),
    v.description('Provides further details on an entry in the report.'),
  ),
  v.metadata({ ref: 'OBTransaction6' }),
)

export type OBTransaction6 = v.InferOutput<typeof OBTransaction6Schema>

export const OBReadDataTransaction6Schema = v.pipe(
  v.partial(v.strictObject({ Transaction: v.array(OBTransaction6Schema) })),
  v.metadata({ ref: 'OBReadDataTransaction6' }),
)

export type OBReadDataTransaction6 = v.InferOutput<typeof OBReadDataTransaction6Schema>

export const PreviousPaymentDateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'Date of most recent direct debit collection.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
  ),
  v.metadata({ ref: 'PreviousPaymentDateTime' }),
)

export type PreviousPaymentDateTime = v.InferOutput<typeof PreviousPaymentDateTimeSchema>

export const OBReadDirectDebit2Schema = v.pipe(
  v.strictObject({
    Data: v.partial(
      v.object({
        DirectDebit: v.array(
          v.pipe(
            v.object({
              AccountId: AccountIdSchema,
              DirectDebitId: v.optional(DirectDebitIdSchema),
              DirectDebitStatusCode: v.optional(OBExternalDirectDebitStatus1CodeSchema),
              Frequency: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Regularity with which direct debit instructions are to be created and processed.',
                  ),
                ),
              ),
              MandateIdentification: MandateIdentificationSchema,
              Name: Name2Schema,
              PreviousPaymentAmount: v.optional(OBActiveOrHistoricCurrencyAndAmount0Schema),
              PreviousPaymentDateTime: v.optional(PreviousPaymentDateTimeSchema),
            }),
            v.description('Account to or from which a cash entry is made.'),
          ),
        ),
      }),
    ),
    Links: v.optional(LinksSchema),
    Meta: v.optional(MetaSchema),
  }),
  v.metadata({ ref: 'OBReadDirectDebit2' }),
)

export type OBReadDirectDebit2 = v.InferOutput<typeof OBReadDirectDebit2Schema>

export const OBReadOffer1Schema = v.pipe(
  v.strictObject({
    Data: v.partial(
      v.object({
        Offer: v.array(
          v.object({
            AccountId: AccountIdSchema,
            Amount: v.optional(
              v.pipe(
                v.object({
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCode1Schema,
                }),
                v.description('Amount of money associated with the offer type.'),
              ),
            ),
            Description: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
                v.description('Further details of the offer.'),
              ),
            ),
            EndDateTime: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Date and time at which the offer ends.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                ),
              ),
            ),
            Fee: v.optional(
              v.pipe(
                v.object({
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCode1Schema,
                }),
                v.description('Fee associated with the offer type.'),
              ),
            ),
            OfferId: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
                v.description(
                  'A unique and immutable identifier used to identify the offer resource. This identifier has no meaning to the account owner.',
                ),
              ),
            ),
            OfferType: v.optional(
              v.pipe(
                v.picklist([
                  'BalanceTransfer',
                  'LimitIncrease',
                  'MoneyTransfer',
                  'Other',
                  'PromotionalRate',
                ]),
                v.description('Offer type, in a coded form.'),
              ),
            ),
            Rate: v.optional(
              v.pipe(
                v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
                v.description('Rate associated with the offer type.'),
              ),
            ),
            StartDateTime: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Date and time at which the offer starts.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                ),
              ),
            ),
            Term: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
                v.description('Further details of the term of the offer.'),
              ),
            ),
            URL: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
                v.description(
                  'URL (Uniform Resource Locator) where documentation on the offer can be found',
                ),
              ),
            ),
            Value: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Value associated with the offer type.'),
              ),
            ),
          }),
        ),
      }),
    ),
    Links: v.optional(LinksSchema),
    Meta: v.optional(MetaSchema),
  }),
  v.metadata({ ref: 'OBReadOffer1' }),
)

export type OBReadOffer1 = v.InferOutput<typeof OBReadOffer1Schema>

export const OBReadParty2Schema = v.pipe(
  v.strictObject({
    Data: v.partial(v.object({ Party: OBParty2Schema })),
    Links: v.optional(LinksSchema),
    Meta: v.optional(MetaSchema),
  }),
  v.metadata({ ref: 'OBReadParty2' }),
)

export type OBReadParty2 = v.InferOutput<typeof OBReadParty2Schema>

export const OBReadParty3Schema = v.pipe(
  v.strictObject({
    Data: v.partial(v.object({ Party: v.array(OBParty2Schema) })),
    Links: v.optional(LinksSchema),
    Meta: v.optional(MetaSchema),
  }),
  v.metadata({ ref: 'OBReadParty3' }),
)

export type OBReadParty3 = v.InferOutput<typeof OBReadParty3Schema>

export const OBInterestCalculationMethod1CodeSchema = v.pipe(
  v.pipe(v.picklist(['ITCO', 'ITOT', 'ITSI']), v.description('Methods of calculating interest')),
  v.metadata({ ref: 'OB_InterestCalculationMethod1Code' }),
)

export type OBInterestCalculationMethod1Code = v.InferOutput<
  typeof OBInterestCalculationMethod1CodeSchema
>

export const OBCodeMnemonicSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^\\w{0,4}$/)),
    v.description('The four letter Mnemonic used within an XML file to identify a code'),
  ),
  v.metadata({ ref: 'OB_CodeMnemonic' }),
)

export type OBCodeMnemonic = v.InferOutput<typeof OBCodeMnemonicSchema>

export const OBOtherCodeType10Schema = v.pipe(
  v.strictObject({
    Code: v.optional(OBCodeMnemonicSchema),
    Description: Description3Schema,
    Name: Name4Schema,
  }),
  v.metadata({ ref: 'OB_OtherCodeType1_0' }),
)

export type OBOtherCodeType10 = v.InferOutput<typeof OBOtherCodeType10Schema>

export const OBInterestFixedVariableType1CodeSchema = v.pipe(
  v.pipe(v.picklist(['INFI', 'INVA']), v.description('Type of interest rate, Fixed or Variable')),
  v.metadata({ ref: 'OB_InterestFixedVariableType1Code' }),
)

export type OBInterestFixedVariableType1Code = v.InferOutput<
  typeof OBInterestFixedVariableType1CodeSchema
>

export const OBOtherCodeType11Schema = v.pipe(
  v.pipe(
    v.strictObject({
      Code: v.optional(OBCodeMnemonicSchema),
      Description: Description3Schema,
      Name: Name4Schema,
    }),
    v.description('Other application frequencies that are not available in the standard code list'),
  ),
  v.metadata({ ref: 'OB_OtherCodeType1_1' }),
)

export type OBOtherCodeType11 = v.InferOutput<typeof OBOtherCodeType11Schema>

export const OBOtherCodeType12Schema = v.pipe(
  v.pipe(
    v.strictObject({
      Code: v.optional(OBCodeMnemonicSchema),
      Description: Description3Schema,
      Name: Name4Schema,
    }),
    v.description('Other calculation frequency which is not available in the standard code set.'),
  ),
  v.metadata({ ref: 'OB_OtherCodeType1_2' }),
)

export type OBOtherCodeType12 = v.InferOutput<typeof OBOtherCodeType12Schema>

export const OBFeeFrequency1Code4Schema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Period e.g. day, week, month etc. for which the fee/charge is capped'),
  ),
  v.metadata({ ref: 'OB_FeeFrequency1Code_4' }),
)

export type OBFeeFrequency1Code4 = v.InferOutput<typeof OBFeeFrequency1Code4Schema>

export const OBAmount14Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
    v.description(
      'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
    ),
  ),
  v.metadata({ ref: 'OB_Amount1_4' }),
)

export type OBAmount14 = v.InferOutput<typeof OBAmount14Schema>

export const OBMinMaxType1CodeSchema = v.pipe(
  v.pipe(v.picklist(['FMMN', 'FMMX']), v.description('Min Max type')),
  v.metadata({ ref: 'OB_MinMaxType1Code' }),
)

export type OBMinMaxType1Code = v.InferOutput<typeof OBMinMaxType1CodeSchema>

export const OBFeeFrequency1Code2Schema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('How frequently the fee/charge is applied to the account'),
  ),
  v.metadata({ ref: 'OB_FeeFrequency1Code_2' }),
)

export type OBFeeFrequency1Code2 = v.InferOutput<typeof OBFeeFrequency1Code2Schema>

export const OBFeeFrequency1Code3Schema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('How frequently the fee/charge is calculated'),
  ),
  v.metadata({ ref: 'OB_FeeFrequency1Code_3' }),
)

export type OBFeeFrequency1Code3 = v.InferOutput<typeof OBFeeFrequency1Code3Schema>

export const OBAmount13Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
    v.description(
      'Fee Amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
    ),
  ),
  v.metadata({ ref: 'OB_Amount1_3' }),
)

export type OBAmount13 = v.InferOutput<typeof OBAmount13Schema>

export const OBRate112Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
    v.description(
      'Rate charged for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
    ),
  ),
  v.metadata({ ref: 'OB_Rate1_1' }),
)

export type OBRate112 = v.InferOutput<typeof OBRate112Schema>

export const OBInterestRateType1Code1Schema = v.pipe(
  v.pipe(
    v.picklist(['INBB', 'INFR', 'INGR', 'INLR', 'INNE', 'INOT']),
    v.description(
      'Rate type for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
    ),
  ),
  v.metadata({ ref: 'OB_InterestRateType1Code_1' }),
)

export type OBInterestRateType1Code1 = v.InferOutput<typeof OBInterestRateType1Code1Schema>

export const OBFeeType1CodeSchema = v.pipe(
  v.pipe(
    v.picklist(['FEPF', 'FTOT', 'FYAF', 'FYAM', 'FYAQ', 'FYCP', 'FYDB', 'FYMI', 'FYXX']),
    v.description('Fee/Charge Type'),
  ),
  v.metadata({ ref: 'OB_FeeType1Code' }),
)

export type OBFeeType1Code = v.InferOutput<typeof OBFeeType1CodeSchema>

export const OBOtherCodeType16Schema = v.pipe(
  v.pipe(
    v.strictObject({
      Code: v.optional(OBCodeMnemonicSchema),
      Description: Description3Schema,
      Name: Name4Schema,
    }),
    v.description('Other application frequencies not covered in the standard code list'),
  ),
  v.metadata({ ref: 'OB_OtherCodeType1_6' }),
)

export type OBOtherCodeType16 = v.InferOutput<typeof OBOtherCodeType16Schema>

export const OBOtherCodeType17Schema = v.pipe(
  v.pipe(
    v.strictObject({
      Code: v.optional(OBCodeMnemonicSchema),
      Description: Description3Schema,
      Name: Name4Schema,
    }),
    v.description('Other calculation frequency which is not available in standard code set.'),
  ),
  v.metadata({ ref: 'OB_OtherCodeType1_7' }),
)

export type OBOtherCodeType17 = v.InferOutput<typeof OBOtherCodeType17Schema>

export const OBOtherCodeType15Schema = v.pipe(
  v.pipe(
    v.strictObject({
      Code: v.optional(OBCodeMnemonicSchema),
      Description: Description3Schema,
      Name: Name4Schema,
    }),
    v.description('Other fee rate type which is not in the standard rate type list'),
  ),
  v.metadata({ ref: 'OB_OtherCodeType1_5' }),
)

export type OBOtherCodeType15 = v.InferOutput<typeof OBOtherCodeType15Schema>

export const OBFeeCategory1CodeSchema = v.pipe(
  v.pipe(
    v.picklist(['FCOT', 'FCRE', 'FCSV']),
    v.description('Categorisation of fees and charges into standard categories.'),
  ),
  v.metadata({ ref: 'OB_FeeCategory1Code' }),
)

export type OBFeeCategory1Code = v.InferOutput<typeof OBFeeCategory1CodeSchema>

export const OBOtherFeeChargeDetailTypeSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Code: v.optional(OBCodeMnemonicSchema),
      Description: Description3Schema,
      FeeCategory: OBFeeCategory1CodeSchema,
      Name: Name4Schema,
    }),
    v.description('Other Fee/charge type which is not available in the standard code set'),
  ),
  v.metadata({ ref: 'OB_OtherFeeChargeDetailType' }),
)

export type OBOtherFeeChargeDetailType = v.InferOutput<typeof OBOtherFeeChargeDetailTypeSchema>

export const OBPeriod1CodeSchema = v.pipe(
  v.pipe(
    v.picklist(['PACT', 'PDAY', 'PHYR', 'PMTH', 'PQTR', 'PWEK', 'PYER']),
    v.description('Period e.g. day, week, month etc. for which the fee/charge is capped'),
  ),
  v.metadata({ ref: 'OB_Period1Code' }),
)

export type OBPeriod1Code = v.InferOutput<typeof OBPeriod1CodeSchema>

export const OBOtherCodeType18Schema = v.pipe(
  v.pipe(
    v.strictObject({
      Code: v.optional(OBCodeMnemonicSchema),
      Description: Description3Schema,
      Name: Name4Schema,
    }),
    v.description('Other fee rate type which is not available in the standard code set'),
  ),
  v.metadata({ ref: 'OB_OtherCodeType1_8' }),
)

export type OBOtherCodeType18 = v.InferOutput<typeof OBOtherCodeType18Schema>

export const OBAmount10Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
    v.description('Cap amount charged for a fee/charge'),
  ),
  v.metadata({ ref: 'OB_Amount1_0' }),
)

export type OBAmount10 = v.InferOutput<typeof OBAmount10Schema>

export const OBFeeFrequency1Code0Schema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Frequency at which the overdraft charge is applied to the account'),
  ),
  v.metadata({ ref: 'OB_FeeFrequency1Code_0' }),
)

export type OBFeeFrequency1Code0 = v.InferOutput<typeof OBFeeFrequency1Code0Schema>

export const OBFeeFrequency1Code1Schema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('How often is the overdraft fee/charge calculated for the account.'),
  ),
  v.metadata({ ref: 'OB_FeeFrequency1Code_1' }),
)

export type OBFeeFrequency1Code1 = v.InferOutput<typeof OBFeeFrequency1Code1Schema>

export const OBAmount12Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
    v.description(
      'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
    ),
  ),
  v.metadata({ ref: 'OB_Amount1_2' }),
)

export type OBAmount12 = v.InferOutput<typeof OBAmount12Schema>

export const OBRate102Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
    v.description(
      'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
    ),
  ),
  v.metadata({ ref: 'OB_Rate1_0' }),
)

export type OBRate102 = v.InferOutput<typeof OBRate102Schema>

export const OBInterestRateType1Code0Schema = v.pipe(
  v.pipe(
    v.picklist(['INBB', 'INFR', 'INGR', 'INLR', 'INNE', 'INOT']),
    v.description(
      'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
    ),
  ),
  v.metadata({ ref: 'OB_InterestRateType1Code_0' }),
)

export type OBInterestRateType1Code0 = v.InferOutput<typeof OBInterestRateType1Code0Schema>

export const OBOverdraftFeeType1CodeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Overdraft fee type'),
  ),
  v.metadata({ ref: 'OB_OverdraftFeeType1Code' }),
)

export type OBOverdraftFeeType1Code = v.InferOutput<typeof OBOverdraftFeeType1CodeSchema>

export const OBAmount11Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
    v.description(
      'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
    ),
  ),
  v.metadata({ ref: 'OB_Amount1_1' }),
)

export type OBAmount11 = v.InferOutput<typeof OBAmount11Schema>

export const OBOtherCodeType14Schema = v.pipe(
  v.pipe(
    v.strictObject({
      Code: v.optional(OBCodeMnemonicSchema),
      Description: Description3Schema,
      Name: Name4Schema,
    }),
    v.description('Other fee rate type code which is not available in the standard code set'),
  ),
  v.metadata({ ref: 'OB_OtherCodeType1_4' }),
)

export type OBOtherCodeType14 = v.InferOutput<typeof OBOtherCodeType14Schema>

export const OBOtherCodeType13Schema = v.pipe(
  v.pipe(
    v.strictObject({
      Code: v.optional(OBCodeMnemonicSchema),
      Description: Description3Schema,
      Name: Name4Schema,
    }),
    v.description('Other Fee type which is not available in the standard code set'),
  ),
  v.metadata({ ref: 'OB_OtherCodeType1_3' }),
)

export type OBOtherCodeType13 = v.InferOutput<typeof OBOtherCodeType13Schema>

export const OBReadProduct2Schema = v.pipe(
  v.pipe(
    v.strictObject({
      Data: v.pipe(
        v.partial(
          v.object({
            Product: v.array(
              v.pipe(
                v.object({
                  AccountId: AccountIdSchema,
                  BCA: v.optional(OBBCAData1Schema),
                  MarketingStateId: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                      v.description(
                        'Unique and unambiguous identification of a  Product Marketing State.',
                      ),
                    ),
                  ),
                  OtherProductType: v.optional(
                    v.pipe(
                      v.object({
                        CreditInterest: v.optional(
                          v.pipe(
                            v.object({
                              TierBandSet: v.pipe(
                                v.array(
                                  v.pipe(
                                    v.object({
                                      CalculationMethod: v.optional(
                                        OBInterestCalculationMethod1CodeSchema,
                                      ),
                                      Destination: v.pipe(
                                        v.picklist(['INOT', 'INPA', 'INSC']),
                                        v.description(
                                          'Describes whether accrued interest is payable only to the BCA or to another bank account',
                                        ),
                                      ),
                                      Notes: v.optional(
                                        v.array(
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.minCodePoints(1),
                                              v.maxCodePoints(2000),
                                            ),
                                            v.description(
                                              'Optional additional notes to supplement the Tier Band Set details',
                                            ),
                                          ),
                                        ),
                                      ),
                                      OtherCalculationMethod: v.optional(OBOtherCodeType10Schema),
                                      OtherDestination: v.optional(OBOtherCodeType10Schema),
                                      TierBand: v.pipe(
                                        v.array(
                                          v.pipe(
                                            v.object({
                                              AER: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                                                ),
                                                v.description(
                                                  'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \nRead more: Annual Equivalent Rate (AER) http://www.investopedia.com/terms/a/aer.asp#ixzz4gfR7IO1A',
                                                ),
                                              ),
                                              ApplicationFrequency: v.pipe(
                                                v.picklist([
                                                  'FQAT',
                                                  'FQDY',
                                                  'FQHY',
                                                  'FQMY',
                                                  'FQOT',
                                                  'FQQY',
                                                  'FQSD',
                                                  'FQWY',
                                                  'FQYY',
                                                ]),
                                                v.description(
                                                  "How often is interest applied to the Product for this tier/band i.e. how often the financial institution pays accumulated interest to the customer's account.",
                                                ),
                                              ),
                                              BankInterestRate: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                                                  ),
                                                  v.description('Bank Interest for the product'),
                                                ),
                                              ),
                                              BankInterestRateType: v.optional(
                                                v.pipe(
                                                  v.picklist([
                                                    'INBB',
                                                    'INFR',
                                                    'INGR',
                                                    'INLR',
                                                    'INNE',
                                                    'INOT',
                                                  ]),
                                                  v.description(
                                                    "Interest rate types, other than AER, which financial institutions may use to describe the annual interest rate payable to the account holder's account.",
                                                  ),
                                                ),
                                              ),
                                              CalculationFrequency: v.optional(
                                                v.pipe(
                                                  v.picklist([
                                                    'FQAT',
                                                    'FQDY',
                                                    'FQHY',
                                                    'FQMY',
                                                    'FQOT',
                                                    'FQQY',
                                                    'FQSD',
                                                    'FQWY',
                                                    'FQYY',
                                                  ]),
                                                  v.description(
                                                    'How often is credit interest calculated for the account.',
                                                  ),
                                                ),
                                              ),
                                              DepositInterestAppliedCoverage: v.optional(
                                                v.pipe(
                                                  v.picklist(['INBA', 'INTI', 'INWH']),
                                                  v.description(
                                                    'Amount on which Interest applied.',
                                                  ),
                                                ),
                                              ),
                                              FixedVariableInterestRateType:
                                                OBInterestFixedVariableType1CodeSchema,
                                              Identification: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.minCodePoints(1),
                                                    v.maxCodePoints(35),
                                                  ),
                                                  v.description(
                                                    'Unique and unambiguous identification of a  Tier Band for the Product.',
                                                  ),
                                                ),
                                              ),
                                              Notes: v.optional(
                                                v.array(
                                                  v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.minCodePoints(1),
                                                      v.maxCodePoints(2000),
                                                    ),
                                                    v.description(
                                                      'Optional additional notes to supplement the Tier Band details',
                                                    ),
                                                  ),
                                                ),
                                              ),
                                              OtherApplicationFrequency:
                                                v.optional(OBOtherCodeType11Schema),
                                              OtherBankInterestType: v.optional(
                                                v.pipe(
                                                  v.object({
                                                    Code: v.optional(OBCodeMnemonicSchema),
                                                    Description: Description3Schema,
                                                    Name: Name4Schema,
                                                  }),
                                                  v.description(
                                                    'Other interest rate types which are not available in the standard code list',
                                                  ),
                                                ),
                                              ),
                                              OtherCalculationFrequency:
                                                v.optional(OBOtherCodeType12Schema),
                                              TierValueMaximum: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                                  ),
                                                  v.description(
                                                    'Maximum deposit value for which the credit interest tier applies.',
                                                  ),
                                                ),
                                              ),
                                              TierValueMinimum: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                                ),
                                                v.description(
                                                  'Minimum deposit value for which the credit interest tier applies.',
                                                ),
                                              ),
                                            }),
                                            v.description('Tier Band Details'),
                                          ),
                                        ),
                                        v.minLength(1),
                                      ),
                                      TierBandMethod: v.pipe(
                                        v.picklist(['INBA', 'INTI', 'INWH']),
                                        v.description(
                                          "The methodology of how credit interest is paid/applied. It can be:-\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n3. Whole\nThe same interest rate is applied irrespective of the product holder's account balance",
                                        ),
                                      ),
                                    }),
                                    v.description(
                                      'The group of tiers or bands for which credit interest can be applied.',
                                    ),
                                  ),
                                ),
                                v.minLength(1),
                              ),
                            }),
                            v.description(
                              'Details about the interest that may be payable to the Account holders',
                            ),
                          ),
                        ),
                        Description: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                          v.description('Description of the Product associated with the account'),
                        ),
                        LoanInterest: v.optional(
                          v.pipe(
                            v.object({
                              LoanInterestTierBandSet: v.pipe(
                                v.array(
                                  v.pipe(
                                    v.object({
                                      CalculationMethod: OBInterestCalculationMethod1CodeSchema,
                                      Identification: v.optional(
                                        v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.minCodePoints(1),
                                            v.maxCodePoints(35),
                                          ),
                                          v.description(
                                            'Loan interest tierbandset identification. Used by  loan providers for internal use purpose.',
                                          ),
                                        ),
                                      ),
                                      LoanInterestFeesCharges: v.optional(
                                        v.array(
                                          v.pipe(
                                            v.object({
                                              LoanInterestFeeChargeCap: v.optional(
                                                v.array(
                                                  v.pipe(
                                                    v.object({
                                                      CappingPeriod: v.optional(
                                                        OBFeeFrequency1Code4Schema,
                                                      ),
                                                      FeeCapAmount: v.optional(OBAmount14Schema),
                                                      FeeCapOccurrence: v.optional(Number1Schema),
                                                      FeeType: v.pipe(
                                                        v.array(
                                                          v.pipe(
                                                            v.picklist([
                                                              'FEPF',
                                                              'FTOT',
                                                              'FYAF',
                                                              'FYAM',
                                                              'FYAQ',
                                                              'FYCP',
                                                              'FYDB',
                                                              'FYMI',
                                                              'FYXX',
                                                            ]),
                                                            v.description(
                                                              'Fee/charge type which is being capped',
                                                            ),
                                                          ),
                                                        ),
                                                        v.minLength(1),
                                                      ),
                                                      MinMaxType: OBMinMaxType1CodeSchema,
                                                      Notes: v.optional(
                                                        v.array(
                                                          v.pipe(
                                                            v.pipe(
                                                              v.string(),
                                                              v.minCodePoints(1),
                                                              v.maxCodePoints(2000),
                                                            ),
                                                            v.description(
                                                              'Free text for adding  extra details for fee charge cap',
                                                            ),
                                                          ),
                                                        ),
                                                      ),
                                                      OtherFeeType: v.optional(
                                                        v.array(
                                                          v.pipe(
                                                            v.object({
                                                              Code: v.optional(
                                                                OBCodeMnemonicSchema,
                                                              ),
                                                              Description: Description3Schema,
                                                              Name: Name4Schema,
                                                            }),
                                                            v.description(
                                                              'Other fee type code which is not available in the standard code set',
                                                            ),
                                                          ),
                                                        ),
                                                      ),
                                                    }),
                                                    v.description(
                                                      'Details about any caps (minimum/maximum charges) that apply to a particular fee/charge',
                                                    ),
                                                  ),
                                                ),
                                              ),
                                              LoanInterestFeeChargeDetail: v.pipe(
                                                v.array(
                                                  v.pipe(
                                                    v.object({
                                                      ApplicationFrequency:
                                                        OBFeeFrequency1Code2Schema,
                                                      CalculationFrequency:
                                                        OBFeeFrequency1Code3Schema,
                                                      FeeAmount: v.optional(OBAmount13Schema),
                                                      FeeRate: v.optional(OBRate112Schema),
                                                      FeeRateType: v.optional(
                                                        OBInterestRateType1Code1Schema,
                                                      ),
                                                      FeeType: OBFeeType1CodeSchema,
                                                      NegotiableIndicator: v.optional(
                                                        v.pipe(
                                                          v.boolean(),
                                                          v.description(
                                                            'Fee/charge which is usually negotiable rather than a fixed amount',
                                                          ),
                                                        ),
                                                      ),
                                                      Notes: v.optional(
                                                        v.array(
                                                          v.pipe(
                                                            v.pipe(
                                                              v.string(),
                                                              v.minCodePoints(1),
                                                              v.maxCodePoints(2000),
                                                            ),
                                                            v.description(
                                                              'Optional additional notes to supplement the fee/charge details.',
                                                            ),
                                                          ),
                                                        ),
                                                      ),
                                                      OtherApplicationFrequency:
                                                        v.optional(OBOtherCodeType16Schema),
                                                      OtherCalculationFrequency:
                                                        v.optional(OBOtherCodeType17Schema),
                                                      OtherFeeRateType:
                                                        v.optional(OBOtherCodeType15Schema),
                                                      OtherFeeType: v.optional(
                                                        OBOtherFeeChargeDetailTypeSchema,
                                                      ),
                                                    }),
                                                    v.description('Other fees/charges details'),
                                                  ),
                                                ),
                                                v.minLength(1),
                                              ),
                                            }),
                                            v.description(
                                              'Contains details of fees and charges which are not associated with either LoanRepayment or features/benefits',
                                            ),
                                          ),
                                        ),
                                      ),
                                      LoanInterestTierBand: v.pipe(
                                        v.array(
                                          v.pipe(
                                            v.object({
                                              FixedVariableInterestRateType:
                                                OBInterestFixedVariableType1CodeSchema,
                                              Identification: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.minCodePoints(1),
                                                    v.maxCodePoints(35),
                                                  ),
                                                  v.description(
                                                    'Unique and unambiguous identification of a  Tier Band for a SME Loan.',
                                                  ),
                                                ),
                                              ),
                                              LoanInterestFeesCharges: v.optional(
                                                v.array(
                                                  v.pipe(
                                                    v.object({
                                                      LoanInterestFeeChargeCap: v.optional(
                                                        v.array(
                                                          v.pipe(
                                                            v.object({
                                                              CappingPeriod: v.optional(
                                                                OBFeeFrequency1Code4Schema,
                                                              ),
                                                              FeeCapAmount:
                                                                v.optional(OBAmount14Schema),
                                                              FeeCapOccurrence:
                                                                v.optional(Number1Schema),
                                                              FeeType: v.pipe(
                                                                v.array(
                                                                  v.pipe(
                                                                    v.picklist([
                                                                      'FEPF',
                                                                      'FTOT',
                                                                      'FYAF',
                                                                      'FYAM',
                                                                      'FYAQ',
                                                                      'FYCP',
                                                                      'FYDB',
                                                                      'FYMI',
                                                                      'FYXX',
                                                                    ]),
                                                                    v.description(
                                                                      'Fee/charge type which is being capped',
                                                                    ),
                                                                  ),
                                                                ),
                                                                v.minLength(1),
                                                              ),
                                                              MinMaxType: OBMinMaxType1CodeSchema,
                                                              Notes: v.optional(
                                                                v.array(
                                                                  v.pipe(
                                                                    v.pipe(
                                                                      v.string(),
                                                                      v.minCodePoints(1),
                                                                      v.maxCodePoints(2000),
                                                                    ),
                                                                    v.description(
                                                                      'Free text for adding  extra details for fee charge cap',
                                                                    ),
                                                                  ),
                                                                ),
                                                              ),
                                                              OtherFeeType: v.optional(
                                                                v.array(
                                                                  v.pipe(
                                                                    v.object({
                                                                      Code: v.optional(
                                                                        OBCodeMnemonicSchema,
                                                                      ),
                                                                      Description:
                                                                        Description3Schema,
                                                                      Name: Name4Schema,
                                                                    }),
                                                                    v.description(
                                                                      'Other fee type code which is not available in the standard code set',
                                                                    ),
                                                                  ),
                                                                ),
                                                              ),
                                                            }),
                                                            v.description(
                                                              'Details about any caps (minimum/maximum charges) that apply to a particular fee/charge',
                                                            ),
                                                          ),
                                                        ),
                                                      ),
                                                      LoanInterestFeeChargeDetail: v.pipe(
                                                        v.array(
                                                          v.pipe(
                                                            v.object({
                                                              ApplicationFrequency:
                                                                OBFeeFrequency1Code2Schema,
                                                              CalculationFrequency:
                                                                OBFeeFrequency1Code3Schema,
                                                              FeeAmount:
                                                                v.optional(OBAmount13Schema),
                                                              FeeRate: v.optional(OBRate112Schema),
                                                              FeeRateType: v.optional(
                                                                OBInterestRateType1Code1Schema,
                                                              ),
                                                              FeeType: OBFeeType1CodeSchema,
                                                              NegotiableIndicator: v.optional(
                                                                v.pipe(
                                                                  v.boolean(),
                                                                  v.description(
                                                                    'Fee/charge which is usually negotiable rather than a fixed amount',
                                                                  ),
                                                                ),
                                                              ),
                                                              Notes: v.optional(
                                                                v.array(
                                                                  v.pipe(
                                                                    v.pipe(
                                                                      v.string(),
                                                                      v.minCodePoints(1),
                                                                      v.maxCodePoints(2000),
                                                                    ),
                                                                    v.description(
                                                                      'Optional additional notes to supplement the fee/charge details.',
                                                                    ),
                                                                  ),
                                                                ),
                                                              ),
                                                              OtherApplicationFrequency:
                                                                v.optional(OBOtherCodeType16Schema),
                                                              OtherCalculationFrequency:
                                                                v.optional(OBOtherCodeType17Schema),
                                                              OtherFeeRateType:
                                                                v.optional(OBOtherCodeType15Schema),
                                                              OtherFeeType: v.optional(
                                                                OBOtherFeeChargeDetailTypeSchema,
                                                              ),
                                                            }),
                                                            v.description(
                                                              'Other fees/charges details',
                                                            ),
                                                          ),
                                                        ),
                                                        v.minLength(1),
                                                      ),
                                                    }),
                                                    v.description(
                                                      'Contains details of fees and charges which are not associated with either LoanRepayment or features/benefits',
                                                    ),
                                                  ),
                                                ),
                                              ),
                                              LoanProviderInterestRate: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                                                  ),
                                                  v.description(
                                                    'Loan provider Interest for the SME Loan product',
                                                  ),
                                                ),
                                              ),
                                              LoanProviderInterestRateType: v.optional(
                                                v.pipe(
                                                  v.picklist([
                                                    'INBB',
                                                    'INFR',
                                                    'INGR',
                                                    'INLR',
                                                    'INNE',
                                                    'INOT',
                                                  ]),
                                                  v.description(
                                                    'Interest rate types, other than APR, which financial institutions may use to describe the annual interest rate payable for the SME Loan.',
                                                  ),
                                                ),
                                              ),
                                              MaxTermPeriod: v.optional(
                                                v.pipe(
                                                  v.picklist([
                                                    'PACT',
                                                    'PDAY',
                                                    'PHYR',
                                                    'PMTH',
                                                    'PQTR',
                                                    'PWEK',
                                                    'PYER',
                                                  ]),
                                                  v.description(
                                                    'The unit of period (days, weeks, months etc.) of the Maximum Term',
                                                  ),
                                                ),
                                              ),
                                              MinTermPeriod: v.pipe(
                                                v.picklist([
                                                  'PACT',
                                                  'PDAY',
                                                  'PHYR',
                                                  'PMTH',
                                                  'PQTR',
                                                  'PWEK',
                                                  'PYER',
                                                ]),
                                                v.description(
                                                  'The unit of period (days, weeks, months etc.) of the Minimum Term',
                                                ),
                                              ),
                                              Notes: v.optional(
                                                v.array(
                                                  v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.minCodePoints(1),
                                                      v.maxCodePoints(2000),
                                                    ),
                                                    v.description(
                                                      'Optional additional notes to supplement the Tier Band details',
                                                    ),
                                                  ),
                                                ),
                                              ),
                                              OtherLoanProviderInterestRateType: v.optional(
                                                v.pipe(
                                                  v.object({
                                                    Code: v.optional(OBCodeMnemonicSchema),
                                                    Description: Description3Schema,
                                                    Name: Name4Schema,
                                                  }),
                                                  v.description(
                                                    'Other loan interest rate types which are not available in the standard code list',
                                                  ),
                                                ),
                                              ),
                                              RepAPR: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                                                ),
                                                v.description(
                                                  'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \nFor SME Loan, this APR is the representative APR which includes any account fees.',
                                                ),
                                              ),
                                              TierValueMaxTerm: v.optional(
                                                v.pipe(
                                                  v.pipe(v.number(), v.integer()),
                                                  v.description(
                                                    'Maximum loan term for which the loan interest tier applies.',
                                                  ),
                                                ),
                                              ),
                                              TierValueMaximum: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                                  ),
                                                  v.description(
                                                    'Maximum loan value for which the loan interest tier applies.',
                                                  ),
                                                ),
                                              ),
                                              TierValueMinTerm: v.pipe(
                                                v.pipe(v.number(), v.integer()),
                                                v.description(
                                                  'Minimum loan term for which the loan interest tier applies.',
                                                ),
                                              ),
                                              TierValueMinimum: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                                ),
                                                v.description(
                                                  'Minimum loan value for which the loan interest tier applies.',
                                                ),
                                              ),
                                            }),
                                            v.description('Tier Band Details'),
                                          ),
                                        ),
                                        v.minLength(1),
                                      ),
                                      Notes: v.optional(
                                        v.array(
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.minCodePoints(1),
                                              v.maxCodePoints(2000),
                                            ),
                                            v.description(
                                              'Optional additional notes to supplement the Tier Band Set details',
                                            ),
                                          ),
                                        ),
                                      ),
                                      OtherCalculationMethod: v.optional(OBOtherCodeType10Schema),
                                      TierBandMethod: v.pipe(
                                        v.picklist(['INBA', 'INTI', 'INWH']),
                                        v.description(
                                          'The methodology of how credit interest is charged. It can be:-\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n3. Whole\nThe same interest rate is applied irrespective of the SME Loan balance',
                                        ),
                                      ),
                                    }),
                                    v.description(
                                      'The group of tiers or bands for which debit interest can be applied.',
                                    ),
                                  ),
                                ),
                                v.minLength(1),
                              ),
                              Notes: v.optional(
                                v.array(
                                  v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                                    v.description(
                                      'Optional additional notes to supplement the LoanInterest',
                                    ),
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Details about the interest that may be payable to the SME Loan holders',
                            ),
                          ),
                        ),
                        Name: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                          v.description('Long name associated with the product'),
                        ),
                        OtherFeesCharges: v.optional(
                          v.array(
                            v.pipe(
                              v.object({
                                FeeChargeCap: v.optional(
                                  v.array(
                                    v.pipe(
                                      v.object({
                                        CappingPeriod: v.optional(OBPeriod1CodeSchema),
                                        FeeCapAmount: v.optional(OBAmount14Schema),
                                        FeeCapOccurrence: v.optional(Number1Schema),
                                        FeeType: v.pipe(
                                          v.array(
                                            v.pipe(
                                              v.picklist([
                                                'FEPF',
                                                'FTOT',
                                                'FYAF',
                                                'FYAM',
                                                'FYAQ',
                                                'FYCP',
                                                'FYDB',
                                                'FYMI',
                                                'FYXX',
                                              ]),
                                              v.description(
                                                'Fee/charge type which is being capped',
                                              ),
                                            ),
                                          ),
                                          v.minLength(1),
                                        ),
                                        MinMaxType: OBMinMaxType1CodeSchema,
                                        Notes: v.optional(
                                          v.array(
                                            v.pipe(
                                              v.pipe(
                                                v.string(),
                                                v.minCodePoints(1),
                                                v.maxCodePoints(2000),
                                              ),
                                              v.description(
                                                'Free text for adding  extra details for fee charge cap',
                                              ),
                                            ),
                                          ),
                                        ),
                                        OtherFeeType: v.optional(
                                          v.array(
                                            v.pipe(
                                              v.object({
                                                Code: v.optional(OBCodeMnemonicSchema),
                                                Description: Description3Schema,
                                                Name: Name4Schema,
                                              }),
                                              v.description(
                                                'Other fee type code which is not available in the standard code set',
                                              ),
                                            ),
                                          ),
                                        ),
                                      }),
                                      v.description(
                                        'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                                      ),
                                    ),
                                  ),
                                ),
                                FeeChargeDetail: v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.object({
                                        ApplicationFrequency: OBFeeFrequency1Code2Schema,
                                        CalculationFrequency: v.optional(
                                          OBFeeFrequency1Code3Schema,
                                        ),
                                        FeeAmount: v.optional(OBAmount13Schema),
                                        FeeApplicableRange: v.optional(
                                          v.pipe(
                                            v.partial(
                                              v.object({
                                                MaximumAmount: v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                                  ),
                                                  v.description(
                                                    'Maximum Amount on which fee is applicable (where it is expressed as an amount)',
                                                  ),
                                                ),
                                                MaximumRate: v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                                                  ),
                                                  v.description(
                                                    'Maximum rate on which fee/charge is applicable(where it is expressed as an rate)',
                                                  ),
                                                ),
                                                MinimumAmount: v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                                  ),
                                                  v.description(
                                                    'Minimum Amount on which fee/charge is applicable (where it is expressed as an amount)',
                                                  ),
                                                ),
                                                MinimumRate: v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                                                  ),
                                                  v.description(
                                                    'Minimum rate on which fee/charge is applicable(where it is expressed as an rate)',
                                                  ),
                                                ),
                                              }),
                                            ),
                                            v.description(
                                              'Range or amounts or rates for which the fee/charge applies',
                                            ),
                                          ),
                                        ),
                                        FeeCategory: OBFeeCategory1CodeSchema,
                                        FeeChargeCap: v.optional(
                                          v.array(
                                            v.pipe(
                                              v.object({
                                                CappingPeriod: v.optional(OBPeriod1CodeSchema),
                                                FeeCapAmount: v.optional(OBAmount14Schema),
                                                FeeCapOccurrence: v.optional(Number1Schema),
                                                FeeType: v.pipe(
                                                  v.array(
                                                    v.pipe(
                                                      v.picklist([
                                                        'FEPF',
                                                        'FTOT',
                                                        'FYAF',
                                                        'FYAM',
                                                        'FYAQ',
                                                        'FYCP',
                                                        'FYDB',
                                                        'FYMI',
                                                        'FYXX',
                                                      ]),
                                                      v.description(
                                                        'Fee/charge type which is being capped',
                                                      ),
                                                    ),
                                                  ),
                                                  v.minLength(1),
                                                ),
                                                MinMaxType: OBMinMaxType1CodeSchema,
                                                Notes: v.optional(
                                                  v.array(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.minCodePoints(1),
                                                        v.maxCodePoints(2000),
                                                      ),
                                                      v.description(
                                                        'Free text for adding  extra details for fee charge cap',
                                                      ),
                                                    ),
                                                  ),
                                                ),
                                                OtherFeeType: v.optional(
                                                  v.array(
                                                    v.pipe(
                                                      v.object({
                                                        Code: v.optional(OBCodeMnemonicSchema),
                                                        Description: Description3Schema,
                                                        Name: Name4Schema,
                                                      }),
                                                      v.description(
                                                        'Other fee type code which is not available in the standard code set',
                                                      ),
                                                    ),
                                                  ),
                                                ),
                                              }),
                                              v.description(
                                                'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                                              ),
                                            ),
                                          ),
                                        ),
                                        FeeRate: v.optional(OBRate112Schema),
                                        FeeRateType: v.optional(OBInterestRateType1Code1Schema),
                                        FeeType: OBFeeType1CodeSchema,
                                        NegotiableIndicator: v.optional(
                                          v.pipe(
                                            v.boolean(),
                                            v.description(
                                              'Fee/charge which is usually negotiable rather than a fixed amount',
                                            ),
                                          ),
                                        ),
                                        Notes: v.optional(
                                          v.array(
                                            v.pipe(
                                              v.pipe(
                                                v.string(),
                                                v.minCodePoints(1),
                                                v.maxCodePoints(2000),
                                              ),
                                              v.description(
                                                'Optional additional notes to supplement the fee/charge details.',
                                              ),
                                            ),
                                          ),
                                        ),
                                        OtherApplicationFrequency:
                                          v.optional(OBOtherCodeType16Schema),
                                        OtherCalculationFrequency:
                                          v.optional(OBOtherCodeType17Schema),
                                        OtherFeeCategoryType: v.optional(OBOtherCodeType10Schema),
                                        OtherFeeRateType: v.optional(OBOtherCodeType18Schema),
                                        OtherFeeType: v.optional(OBOtherFeeChargeDetailTypeSchema),
                                      }),
                                      v.description('Other fees/charges details'),
                                    ),
                                  ),
                                  v.minLength(1),
                                ),
                                OtherTariffType: v.optional(
                                  v.pipe(
                                    v.object({
                                      Code: v.optional(OBCodeMnemonicSchema),
                                      Description: Description3Schema,
                                      Name: Name4Schema,
                                    }),
                                    v.description(
                                      'Other tariff type which is not in the standard list.',
                                    ),
                                  ),
                                ),
                                TariffName: v.optional(
                                  v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                                    v.description('Name of the tariff'),
                                  ),
                                ),
                                TariffType: v.optional(
                                  v.pipe(
                                    v.picklist(['TTEL', 'TTMX', 'TTOT']),
                                    v.description('TariffType which defines the fee and charges.'),
                                  ),
                                ),
                              }),
                              v.description(
                                'Contains details of fees and charges which are not associated with either Overdraft or features/benefits',
                              ),
                            ),
                          ),
                        ),
                        Overdraft: v.optional(
                          v.pipe(
                            v.object({
                              Notes: v.optional(
                                v.array(
                                  v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                                    v.description('Associated Notes about the overdraft rates'),
                                  ),
                                ),
                              ),
                              OverdraftTierBandSet: v.pipe(
                                v.array(
                                  v.pipe(
                                    v.object({
                                      AuthorisedIndicator: v.optional(
                                        v.pipe(
                                          v.boolean(),
                                          v.description(
                                            'Indicates if the Overdraft is authorised (Y) or unauthorised (N)',
                                          ),
                                        ),
                                      ),
                                      BufferAmount: v.optional(
                                        v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                          ),
                                          v.description(
                                            'When a customer exceeds their credit limit, a financial institution will not charge the customer unauthorised overdraft charges if they do not exceed by more than the buffer amount. Note: Authorised overdraft charges may still apply.',
                                          ),
                                        ),
                                      ),
                                      Identification: v.optional(
                                        v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.minCodePoints(1),
                                            v.maxCodePoints(35),
                                          ),
                                          v.description(
                                            'Unique and unambiguous identification of a  Tier Band for a overdraft product.',
                                          ),
                                        ),
                                      ),
                                      Notes: v.optional(
                                        v.array(
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.minCodePoints(1),
                                              v.maxCodePoints(2000),
                                            ),
                                            v.description(
                                              'Optional additional notes to supplement the overdraft Tier Band Set details',
                                            ),
                                          ),
                                        ),
                                      ),
                                      OverdraftFeesCharges: v.optional(
                                        v.array(
                                          v.pipe(
                                            v.object({
                                              OverdraftFeeChargeCap: v.optional(
                                                v.array(
                                                  v.pipe(
                                                    v.object({
                                                      CappingPeriod:
                                                        v.optional(OBPeriod1CodeSchema),
                                                      FeeCapAmount: v.optional(OBAmount10Schema),
                                                      FeeCapOccurrence: v.optional(Number0Schema),
                                                      FeeType: v.pipe(
                                                        v.array(
                                                          v.pipe(
                                                            v.picklist([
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
                                                            ]),
                                                            v.description(
                                                              'Fee/charge type which is being capped',
                                                            ),
                                                          ),
                                                        ),
                                                        v.minLength(1),
                                                      ),
                                                      MinMaxType: OBMinMaxType1CodeSchema,
                                                      Notes: v.optional(
                                                        v.array(
                                                          v.pipe(
                                                            v.pipe(
                                                              v.string(),
                                                              v.minCodePoints(1),
                                                              v.maxCodePoints(2000),
                                                            ),
                                                            v.description(
                                                              'Notes related to Overdraft fee charge cap',
                                                            ),
                                                          ),
                                                        ),
                                                      ),
                                                      OtherFeeType: v.optional(
                                                        v.array(
                                                          v.pipe(
                                                            v.object({
                                                              Code: v.optional(
                                                                OBCodeMnemonicSchema,
                                                              ),
                                                              Description: Description3Schema,
                                                              Name: Name4Schema,
                                                            }),
                                                            v.description(
                                                              'Other fee type code which is not available in the standard code set',
                                                            ),
                                                          ),
                                                        ),
                                                      ),
                                                    }),
                                                    v.description(
                                                      'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                                    ),
                                                  ),
                                                ),
                                              ),
                                              OverdraftFeeChargeDetail: v.pipe(
                                                v.array(
                                                  v.pipe(
                                                    v.object({
                                                      ApplicationFrequency:
                                                        OBFeeFrequency1Code0Schema,
                                                      CalculationFrequency: v.optional(
                                                        OBFeeFrequency1Code1Schema,
                                                      ),
                                                      FeeAmount: v.optional(OBAmount12Schema),
                                                      FeeRate: v.optional(OBRate102Schema),
                                                      FeeRateType: v.optional(
                                                        OBInterestRateType1Code0Schema,
                                                      ),
                                                      FeeType: OBOverdraftFeeType1CodeSchema,
                                                      IncrementalBorrowingAmount:
                                                        v.optional(OBAmount11Schema),
                                                      NegotiableIndicator: v.optional(
                                                        v.pipe(
                                                          v.boolean(),
                                                          v.description(
                                                            'Indicates whether fee and charges are negotiable',
                                                          ),
                                                        ),
                                                      ),
                                                      Notes: v.optional(
                                                        v.array(
                                                          v.pipe(
                                                            v.pipe(
                                                              v.string(),
                                                              v.minCodePoints(1),
                                                              v.maxCodePoints(2000),
                                                            ),
                                                            v.description(
                                                              'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                                            ),
                                                          ),
                                                        ),
                                                      ),
                                                      OtherApplicationFrequency:
                                                        v.optional(OBOtherCodeType11Schema),
                                                      OtherCalculationFrequency:
                                                        v.optional(OBOtherCodeType12Schema),
                                                      OtherFeeRateType:
                                                        v.optional(OBOtherCodeType14Schema),
                                                      OtherFeeType:
                                                        v.optional(OBOtherCodeType13Schema),
                                                      OverdraftControlIndicator: v.optional(
                                                        v.pipe(
                                                          v.boolean(),
                                                          v.description(
                                                            "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                                          ),
                                                        ),
                                                      ),
                                                      OverdraftFeeChargeCap: v.optional(
                                                        v.array(
                                                          v.pipe(
                                                            v.object({
                                                              CappingPeriod:
                                                                v.optional(OBPeriod1CodeSchema),
                                                              FeeCapAmount:
                                                                v.optional(OBAmount10Schema),
                                                              FeeCapOccurrence:
                                                                v.optional(Number0Schema),
                                                              FeeType: v.pipe(
                                                                v.array(
                                                                  v.pipe(
                                                                    v.picklist([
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
                                                                    ]),
                                                                    v.description(
                                                                      'Fee/charge type which is being capped',
                                                                    ),
                                                                  ),
                                                                ),
                                                                v.minLength(1),
                                                              ),
                                                              MinMaxType: OBMinMaxType1CodeSchema,
                                                              Notes: v.optional(
                                                                v.array(
                                                                  v.pipe(
                                                                    v.pipe(
                                                                      v.string(),
                                                                      v.minCodePoints(1),
                                                                      v.maxCodePoints(2000),
                                                                    ),
                                                                    v.description(
                                                                      'Notes related to Overdraft fee charge cap',
                                                                    ),
                                                                  ),
                                                                ),
                                                              ),
                                                              OtherFeeType: v.optional(
                                                                v.array(
                                                                  v.pipe(
                                                                    v.object({
                                                                      Code: v.optional(
                                                                        OBCodeMnemonicSchema,
                                                                      ),
                                                                      Description:
                                                                        Description3Schema,
                                                                      Name: Name4Schema,
                                                                    }),
                                                                    v.description(
                                                                      'Other fee type code which is not available in the standard code set',
                                                                    ),
                                                                  ),
                                                                ),
                                                              ),
                                                            }),
                                                            v.description(
                                                              'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                                            ),
                                                          ),
                                                        ),
                                                      ),
                                                    }),
                                                    v.description('Details about the fees/charges'),
                                                  ),
                                                ),
                                                v.minLength(1),
                                              ),
                                            }),
                                            v.description('Overdraft fees and charges details'),
                                          ),
                                        ),
                                      ),
                                      OverdraftTierBand: v.pipe(
                                        v.array(
                                          v.pipe(
                                            v.object({
                                              AgreementLengthMax: v.optional(
                                                v.pipe(
                                                  v.pipe(v.number(), v.integer()),
                                                  v.description(
                                                    'Specifies the maximum length of a band for a fixed overdraft agreement',
                                                  ),
                                                ),
                                              ),
                                              AgreementLengthMin: v.optional(
                                                v.pipe(
                                                  v.pipe(v.number(), v.integer()),
                                                  v.description(
                                                    'Specifies the minimum length of a band for a fixed overdraft agreement',
                                                  ),
                                                ),
                                              ),
                                              AgreementPeriod: v.optional(
                                                v.pipe(
                                                  v.picklist([
                                                    'PACT',
                                                    'PDAY',
                                                    'PHYR',
                                                    'PMTH',
                                                    'PQTR',
                                                    'PWEK',
                                                    'PYER',
                                                  ]),
                                                  v.description(
                                                    'Specifies the period of a fixed length overdraft agreement',
                                                  ),
                                                ),
                                              ),
                                              BankGuaranteedIndicator: v.optional(
                                                v.pipe(
                                                  v.boolean(),
                                                  v.description(
                                                    'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it�s part of a government scheme, or whether the rate may vary dependent on the applicant�s circumstances.',
                                                  ),
                                                ),
                                              ),
                                              EAR: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                                                  ),
                                                  v.description(
                                                    'EAR means Effective Annual Rate and/or Equivalent Annual Rate (frequently\nused interchangeably), being the actual annual interest rate of an Overdraft.',
                                                  ),
                                                ),
                                              ),
                                              Identification: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.minCodePoints(1),
                                                    v.maxCodePoints(35),
                                                  ),
                                                  v.description(
                                                    'Unique and unambiguous identification of a  Tier Band for a overdraft.',
                                                  ),
                                                ),
                                              ),
                                              Notes: v.optional(
                                                v.array(
                                                  v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.minCodePoints(1),
                                                      v.maxCodePoints(2000),
                                                    ),
                                                    v.description(
                                                      'Optional additional notes to supplement the Tier/band details',
                                                    ),
                                                  ),
                                                ),
                                              ),
                                              OverdraftFeesCharges: v.optional(
                                                v.array(
                                                  v.pipe(
                                                    v.object({
                                                      OverdraftFeeChargeCap: v.optional(
                                                        v.array(
                                                          v.pipe(
                                                            v.object({
                                                              CappingPeriod:
                                                                v.optional(OBPeriod1CodeSchema),
                                                              FeeCapAmount:
                                                                v.optional(OBAmount10Schema),
                                                              FeeCapOccurrence:
                                                                v.optional(Number0Schema),
                                                              FeeType: v.pipe(
                                                                v.array(
                                                                  v.pipe(
                                                                    v.picklist([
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
                                                                    ]),
                                                                    v.description(
                                                                      'Fee/charge type which is being capped',
                                                                    ),
                                                                  ),
                                                                ),
                                                                v.minLength(1),
                                                              ),
                                                              MinMaxType: OBMinMaxType1CodeSchema,
                                                              Notes: v.optional(
                                                                v.array(
                                                                  v.pipe(
                                                                    v.pipe(
                                                                      v.string(),
                                                                      v.minCodePoints(1),
                                                                      v.maxCodePoints(2000),
                                                                    ),
                                                                    v.description(
                                                                      'Notes related to Overdraft fee charge cap',
                                                                    ),
                                                                  ),
                                                                ),
                                                              ),
                                                              OtherFeeType: v.optional(
                                                                v.array(
                                                                  v.pipe(
                                                                    v.object({
                                                                      Code: v.optional(
                                                                        OBCodeMnemonicSchema,
                                                                      ),
                                                                      Description:
                                                                        Description3Schema,
                                                                      Name: Name4Schema,
                                                                    }),
                                                                    v.description(
                                                                      'Other fee type code which is not available in the standard code set',
                                                                    ),
                                                                  ),
                                                                ),
                                                              ),
                                                            }),
                                                            v.description(
                                                              'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                                            ),
                                                          ),
                                                        ),
                                                      ),
                                                      OverdraftFeeChargeDetail: v.pipe(
                                                        v.array(
                                                          v.pipe(
                                                            v.object({
                                                              ApplicationFrequency:
                                                                OBFeeFrequency1Code0Schema,
                                                              CalculationFrequency: v.optional(
                                                                OBFeeFrequency1Code1Schema,
                                                              ),
                                                              FeeAmount:
                                                                v.optional(OBAmount12Schema),
                                                              FeeRate: v.optional(OBRate102Schema),
                                                              FeeRateType: v.optional(
                                                                OBInterestRateType1Code0Schema,
                                                              ),
                                                              FeeType:
                                                                OBOverdraftFeeType1CodeSchema,
                                                              IncrementalBorrowingAmount:
                                                                v.optional(OBAmount11Schema),
                                                              NegotiableIndicator: v.optional(
                                                                v.pipe(
                                                                  v.boolean(),
                                                                  v.description(
                                                                    'Indicates whether fee and charges are negotiable',
                                                                  ),
                                                                ),
                                                              ),
                                                              Notes: v.optional(
                                                                v.array(
                                                                  v.pipe(
                                                                    v.pipe(
                                                                      v.string(),
                                                                      v.minCodePoints(1),
                                                                      v.maxCodePoints(2000),
                                                                    ),
                                                                    v.description(
                                                                      'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                                                    ),
                                                                  ),
                                                                ),
                                                              ),
                                                              OtherApplicationFrequency:
                                                                v.optional(OBOtherCodeType11Schema),
                                                              OtherCalculationFrequency:
                                                                v.optional(OBOtherCodeType12Schema),
                                                              OtherFeeRateType:
                                                                v.optional(OBOtherCodeType14Schema),
                                                              OtherFeeType:
                                                                v.optional(OBOtherCodeType13Schema),
                                                              OverdraftControlIndicator: v.optional(
                                                                v.pipe(
                                                                  v.boolean(),
                                                                  v.description(
                                                                    "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                                                  ),
                                                                ),
                                                              ),
                                                              OverdraftFeeChargeCap: v.optional(
                                                                v.array(
                                                                  v.pipe(
                                                                    v.object({
                                                                      CappingPeriod:
                                                                        v.optional(
                                                                          OBPeriod1CodeSchema,
                                                                        ),
                                                                      FeeCapAmount:
                                                                        v.optional(
                                                                          OBAmount10Schema,
                                                                        ),
                                                                      FeeCapOccurrence:
                                                                        v.optional(Number0Schema),
                                                                      FeeType: v.pipe(
                                                                        v.array(
                                                                          v.pipe(
                                                                            v.picklist([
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
                                                                            ]),
                                                                            v.description(
                                                                              'Fee/charge type which is being capped',
                                                                            ),
                                                                          ),
                                                                        ),
                                                                        v.minLength(1),
                                                                      ),
                                                                      MinMaxType:
                                                                        OBMinMaxType1CodeSchema,
                                                                      Notes: v.optional(
                                                                        v.array(
                                                                          v.pipe(
                                                                            v.pipe(
                                                                              v.string(),
                                                                              v.minCodePoints(1),
                                                                              v.maxCodePoints(2000),
                                                                            ),
                                                                            v.description(
                                                                              'Notes related to Overdraft fee charge cap',
                                                                            ),
                                                                          ),
                                                                        ),
                                                                      ),
                                                                      OtherFeeType: v.optional(
                                                                        v.array(
                                                                          v.pipe(
                                                                            v.object({
                                                                              Code: v.optional(
                                                                                OBCodeMnemonicSchema,
                                                                              ),
                                                                              Description:
                                                                                Description3Schema,
                                                                              Name: Name4Schema,
                                                                            }),
                                                                            v.description(
                                                                              'Other fee type code which is not available in the standard code set',
                                                                            ),
                                                                          ),
                                                                        ),
                                                                      ),
                                                                    }),
                                                                    v.description(
                                                                      'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                                                    ),
                                                                  ),
                                                                ),
                                                              ),
                                                            }),
                                                            v.description(
                                                              'Details about the fees/charges',
                                                            ),
                                                          ),
                                                        ),
                                                        v.minLength(1),
                                                      ),
                                                    }),
                                                    v.description('Overdraft fees and charges'),
                                                  ),
                                                ),
                                              ),
                                              OverdraftInterestChargingCoverage: v.optional(
                                                v.pipe(
                                                  v.picklist(['INBA', 'INTI', 'INWH']),
                                                  v.description(
                                                    'Refers to which interest rate is applied when interests are tiered. For example, if an overdraft balance is �2k and the interest tiers are:- 0-�500 0.1%, 500-1000 0.2%, 1000-10000 0.5%, then the applicable interest rate could either be 0.5% of the entire balance (since the account balance sits in the top interest tier) or (0.1%*500)+(0.2%*500)+(0.5%*1000). In the 1st situation, we say the interest is applied to the �Whole� of the account balance,  and in the 2nd that it is �Tiered�.',
                                                  ),
                                                ),
                                              ),
                                              TierValueMax: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                                  ),
                                                  v.description(
                                                    'Maximum value of Overdraft Tier/Band',
                                                  ),
                                                ),
                                              ),
                                              TierValueMin: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                                ),
                                                v.description(
                                                  'Minimum value of Overdraft Tier/Band',
                                                ),
                                              ),
                                            }),
                                            v.description(
                                              'Provides overdraft details for a specific tier or band',
                                            ),
                                          ),
                                        ),
                                        v.minLength(1),
                                      ),
                                      OverdraftType: v.optional(
                                        v.pipe(
                                          v.picklist(['OVCO', 'OVOD', 'OVOT']),
                                          v.description(
                                            "An overdraft can either be 'committed' which means that the facility cannot be withdrawn without reasonable notification before it's agreed end date, or 'on demand' which means that the financial institution can demand repayment at any point in time.",
                                          ),
                                        ),
                                      ),
                                      TierBandMethod: v.pipe(
                                        v.picklist(['INBA', 'INTI', 'INWH']),
                                        v.description(
                                          "The methodology of how overdraft is charged. It can be:\n'Whole'  Where the same charge/rate is applied to the entirety of the overdraft balance (where charges are applicable). \n'Tiered' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount tiers defined by the lending financial organisation\n'Banded' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount bands defined by a government organisation.",
                                        ),
                                      ),
                                    }),
                                    v.description('Tier band set details'),
                                  ),
                                ),
                                v.minLength(1),
                              ),
                            }),
                            v.description('Borrowing details'),
                          ),
                        ),
                        ProductDetails: v.optional(
                          v.partial(
                            v.object({
                              FeeFreeLength: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('The length/duration of the fee free period'),
                              ),
                              FeeFreeLengthPeriod: v.pipe(
                                v.picklist([
                                  'PACT',
                                  'PDAY',
                                  'PHYR',
                                  'PMTH',
                                  'PQTR',
                                  'PWEK',
                                  'PYER',
                                ]),
                                v.description(
                                  'The unit of period (days, weeks, months etc.) of the promotional length',
                                ),
                              ),
                              MonthlyMaximumCharge: v.pipe(
                                v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                                v.description(
                                  'The maximum relevant charges that could accrue as defined fully in Part 7 of the CMA order',
                                ),
                              ),
                              Notes: v.array(
                                v.pipe(
                                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                                  v.description(
                                    'Optional additional notes to supplement the Core product details',
                                  ),
                                ),
                              ),
                              OtherSegment: OBOtherCodeType10Schema,
                              Segment: v.array(
                                v.pipe(
                                  v.picklist([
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
                                  ]),
                                  v.description(
                                    'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd ',
                                  ),
                                ),
                              ),
                            }),
                          ),
                        ),
                        Repayment: v.optional(
                          v.pipe(
                            v.partial(
                              v.object({
                                AmountType: v.pipe(
                                  v.picklist([
                                    'RABD',
                                    'RABL',
                                    'RACI',
                                    'RAFC',
                                    'RAIO',
                                    'RALT',
                                    'USOT',
                                  ]),
                                  v.description(
                                    'The repayment is for paying just the interest only or both interest and capital or bullet amount or balance to date etc',
                                  ),
                                ),
                                Notes: v.array(
                                  v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                                    v.description(
                                      'Optional additional notes to supplement the Repayment',
                                    ),
                                  ),
                                ),
                                OtherAmountType: v.pipe(
                                  v.object({
                                    Code: v.optional(OBCodeMnemonicSchema),
                                    Description: Description3Schema,
                                    Name: Name4Schema,
                                  }),
                                  v.description(
                                    'Other amount type which is not in the standard code list',
                                  ),
                                ),
                                OtherRepaymentFrequency: v.pipe(
                                  v.object({
                                    Code: v.optional(OBCodeMnemonicSchema),
                                    Description: Description3Schema,
                                    Name: Name4Schema,
                                  }),
                                  v.description(
                                    'Other repayment frequency which is not in the standard code list',
                                  ),
                                ),
                                OtherRepaymentType: v.pipe(
                                  v.object({
                                    Code: v.optional(OBCodeMnemonicSchema),
                                    Description: Description3Schema,
                                    Name: Name4Schema,
                                  }),
                                  v.description(
                                    'Other repayment type which is not in the standard code list',
                                  ),
                                ),
                                RepaymentFeeCharges: v.pipe(
                                  v.object({
                                    RepaymentFeeChargeCap: v.optional(
                                      v.array(
                                        v.pipe(
                                          v.object({
                                            CappingPeriod: v.optional(OBPeriod1CodeSchema),
                                            FeeCapAmount: v.optional(OBAmount14Schema),
                                            FeeCapOccurrence: v.optional(Number1Schema),
                                            FeeType: v.pipe(
                                              v.array(
                                                v.pipe(
                                                  v.picklist([
                                                    'FEPF',
                                                    'FTOT',
                                                    'FYAF',
                                                    'FYAM',
                                                    'FYAQ',
                                                    'FYCP',
                                                    'FYDB',
                                                    'FYMI',
                                                    'FYXX',
                                                  ]),
                                                  v.description(
                                                    'Fee/charge type which is being capped',
                                                  ),
                                                ),
                                              ),
                                              v.minLength(1),
                                            ),
                                            MinMaxType: OBMinMaxType1CodeSchema,
                                            Notes: v.optional(
                                              v.array(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.minCodePoints(1),
                                                    v.maxCodePoints(2000),
                                                  ),
                                                  v.description(
                                                    'Free text for adding  extra details for fee charge cap',
                                                  ),
                                                ),
                                              ),
                                            ),
                                            OtherFeeType: v.optional(
                                              v.array(
                                                v.pipe(
                                                  v.object({
                                                    Code: v.optional(OBCodeMnemonicSchema),
                                                    Description: Description3Schema,
                                                    Name: Name4Schema,
                                                  }),
                                                  v.description(
                                                    'Other fee type code which is not available in the standard code set',
                                                  ),
                                                ),
                                              ),
                                            ),
                                          }),
                                          v.description(
                                            'RepaymentFeeChargeCap sets daily, weekly, monthly, yearly limits on the fees that are charged',
                                          ),
                                        ),
                                      ),
                                    ),
                                    RepaymentFeeChargeDetail: v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.object({
                                            ApplicationFrequency: OBFeeFrequency1Code2Schema,
                                            CalculationFrequency: OBFeeFrequency1Code3Schema,
                                            FeeAmount: v.optional(OBAmount13Schema),
                                            FeeRate: v.optional(OBRate112Schema),
                                            FeeRateType: v.optional(OBInterestRateType1Code1Schema),
                                            FeeType: OBFeeType1CodeSchema,
                                            NegotiableIndicator: v.optional(
                                              v.pipe(
                                                v.boolean(),
                                                v.description(
                                                  'Fee/charge which is usually negotiable rather than a fixed amount',
                                                ),
                                              ),
                                            ),
                                            Notes: v.optional(
                                              v.array(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.minCodePoints(1),
                                                    v.maxCodePoints(2000),
                                                  ),
                                                  v.description(
                                                    'Optional additional notes to supplement the fee/charge details.',
                                                  ),
                                                ),
                                              ),
                                            ),
                                            OtherApplicationFrequency:
                                              v.optional(OBOtherCodeType16Schema),
                                            OtherCalculationFrequency:
                                              v.optional(OBOtherCodeType17Schema),
                                            OtherFeeRateType: v.optional(OBOtherCodeType18Schema),
                                            OtherFeeType: v.optional(
                                              OBOtherFeeChargeDetailTypeSchema,
                                            ),
                                          }),
                                          v.description(
                                            'Details about specific fees/charges that are applied for repayment',
                                          ),
                                        ),
                                      ),
                                      v.minLength(1),
                                    ),
                                  }),
                                  v.description(
                                    'Applicable fee/charges for repayment such as prepayment, full early repayment or non repayment.',
                                  ),
                                ),
                                RepaymentFrequency: v.pipe(
                                  v.picklist([
                                    'SMDA',
                                    'SMFL',
                                    'SMFO',
                                    'SMHY',
                                    'SMMO',
                                    'SMOT',
                                    'SMQU',
                                    'SMWE',
                                    'SMYE',
                                  ]),
                                  v.description('Repayment frequency'),
                                ),
                                RepaymentHoliday: v.array(
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        MaxHolidayLength: v.pipe(
                                          v.pipe(v.number(), v.integer()),
                                          v.description(
                                            'The maximum length/duration of a Repayment Holiday',
                                          ),
                                        ),
                                        MaxHolidayPeriod: v.pipe(
                                          v.picklist([
                                            'PACT',
                                            'PDAY',
                                            'PHYR',
                                            'PMTH',
                                            'PQTR',
                                            'PWEK',
                                            'PYER',
                                          ]),
                                          v.description(
                                            'The unit of period (days, weeks, months etc.) of the repayment holiday',
                                          ),
                                        ),
                                        Notes: v.array(
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.minCodePoints(1),
                                              v.maxCodePoints(2000),
                                            ),
                                            v.description(
                                              'Free text for adding details for repayment holiday',
                                            ),
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description('Details of capital repayment holiday if any'),
                                  ),
                                ),
                                RepaymentType: v.pipe(
                                  v.picklist([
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
                                  ]),
                                  v.description('Repayment type'),
                                ),
                              }),
                            ),
                            v.description('Repayment details of the Loan product'),
                          ),
                        ),
                        SupplementaryData: v.optional(OBSupplementaryData1Schema),
                      }),
                      v.description('Other product type details associated with the account.'),
                    ),
                  ),
                  PCA: v.optional(OBPCAData1Schema),
                  ProductId: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
                      v.description(
                        'The unique ID that has been internally assigned by the financial institution to each of the current account banking products they market to their retail and/or small to medium enterprise (SME) customers.',
                      ),
                    ),
                  ),
                  ProductName: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                      v.description(
                        'The name of the Product used for marketing purposes from a customer perspective. I.e. what the customer would recognise.',
                      ),
                    ),
                  ),
                  ProductType: v.pipe(
                    v.picklist([
                      'BusinessCurrentAccount',
                      'CommercialCreditCard',
                      'Other',
                      'PersonalCurrentAccount',
                      'SMELoan',
                    ]),
                    v.description(
                      'Product type : Personal Current Account, Business Current Account',
                    ),
                  ),
                  SecondaryProductId: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                      v.description(
                        'Any secondary Identification which  supports Product Identifier to uniquely identify the current account banking products.',
                      ),
                    ),
                  ),
                }),
                v.description('Product details associated with the Account'),
              ),
            ),
          }),
        ),
        v.description('Aligning with the read write specs structure.'),
      ),
      Links: v.optional(LinksSchema),
      Meta: v.optional(MetaSchema),
    }),
    v.description('Product details of Other Product which is not avaiable in the standard list'),
  ),
  v.metadata({ ref: 'OBReadProduct2' }),
)

export type OBReadProduct2 = v.InferOutput<typeof OBReadProduct2Schema>

export const ScheduledPaymentDateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date on which the scheduled payment will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
  ),
  v.metadata({ ref: 'ScheduledPaymentDateTime' }),
)

export type ScheduledPaymentDateTime = v.InferOutput<typeof ScheduledPaymentDateTimeSchema>

export const ScheduledPaymentIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
    v.description(
      'A unique and immutable identifier used to identify the scheduled payment resource. This identifier has no meaning to the account owner.',
    ),
  ),
  v.metadata({ ref: 'ScheduledPaymentId' }),
)

export type ScheduledPaymentId = v.InferOutput<typeof ScheduledPaymentIdSchema>

export const OBScheduledPayment3Schema = v.pipe(
  v.strictObject({
    AccountId: AccountIdSchema,
    CreditorAccount: v.optional(OBCashAccount51Schema),
    CreditorAgent: v.optional(OBBranchAndFinancialInstitutionIdentification51Schema),
    DebtorReference: v.optional(DebtorReferenceSchema),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmount1Schema,
    Reference: v.optional(ReferenceSchema),
    ScheduledPaymentDateTime: ScheduledPaymentDateTimeSchema,
    ScheduledPaymentId: v.optional(ScheduledPaymentIdSchema),
    ScheduledType: OBExternalScheduleType1CodeSchema,
  }),
  v.metadata({ ref: 'OBScheduledPayment3' }),
)

export type OBScheduledPayment3 = v.InferOutput<typeof OBScheduledPayment3Schema>

export const OBReadScheduledPayment3Schema = v.pipe(
  v.strictObject({
    Data: v.partial(v.object({ ScheduledPayment: v.array(OBScheduledPayment3Schema) })),
    Links: v.optional(LinksSchema),
    Meta: v.optional(MetaSchema),
  }),
  v.metadata({ ref: 'OBReadScheduledPayment3' }),
)

export type OBReadScheduledPayment3 = v.InferOutput<typeof OBReadScheduledPayment3Schema>

export const StandingOrderIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
    v.description(
      'A unique and immutable identifier used to identify the standing order resource. This identifier has no meaning to the account owner.',
    ),
  ),
  v.metadata({ ref: 'StandingOrderId' }),
)

export type StandingOrderId = v.InferOutput<typeof StandingOrderIdSchema>

export const OBStandingOrder6Schema = v.pipe(
  v.strictObject({
    AccountId: AccountIdSchema,
    CreditorAccount: v.optional(OBCashAccount51Schema),
    CreditorAgent: v.optional(OBBranchAndFinancialInstitutionIdentification51Schema),
    FinalPaymentAmount: v.optional(OBActiveOrHistoricCurrencyAndAmount4Schema),
    FinalPaymentDateTime: v.optional(FinalPaymentDateTimeSchema),
    FirstPaymentAmount: v.optional(OBActiveOrHistoricCurrencyAndAmount2Schema),
    FirstPaymentDateTime: v.optional(FirstPaymentDateTimeSchema),
    Frequency: Frequency1Schema,
    LastPaymentAmount: v.optional(OBActiveOrHistoricCurrencyAndAmount11Schema),
    LastPaymentDateTime: v.optional(LastPaymentDateTimeSchema),
    NextPaymentAmount: v.optional(OBActiveOrHistoricCurrencyAndAmount3Schema),
    NextPaymentDateTime: v.optional(NextPaymentDateTimeSchema),
    NumberOfPayments: v.optional(NumberOfPaymentsSchema),
    Reference: v.optional(ReferenceSchema),
    StandingOrderId: v.optional(StandingOrderIdSchema),
    StandingOrderStatusCode: v.optional(OBExternalStandingOrderStatus1CodeSchema),
    SupplementaryData: v.optional(OBSupplementaryData1Schema),
  }),
  v.metadata({ ref: 'OBStandingOrder6' }),
)

export type OBStandingOrder6 = v.InferOutput<typeof OBStandingOrder6Schema>

export const OBReadStandingOrder6Schema = v.pipe(
  v.strictObject({
    Data: v.partial(v.object({ StandingOrder: v.array(OBStandingOrder6Schema) })),
    Links: v.optional(LinksSchema),
    Meta: v.optional(MetaSchema),
  }),
  v.metadata({ ref: 'OBReadStandingOrder6' }),
)

export type OBReadStandingOrder6 = v.InferOutput<typeof OBReadStandingOrder6Schema>

export const OBReadStatement2Schema = v.pipe(
  v.strictObject({
    Data: OBReadDataStatement2Schema,
    Links: v.optional(LinksSchema),
    Meta: v.optional(MetaSchema),
  }),
  v.metadata({ ref: 'OBReadStatement2' }),
)

export type OBReadStatement2 = v.InferOutput<typeof OBReadStatement2Schema>

export const OBReadTransaction6Schema = v.pipe(
  v.strictObject({
    Data: OBReadDataTransaction6Schema,
    Links: v.optional(LinksSchema),
    Meta: v.optional(MetaSchema),
  }),
  v.metadata({ ref: 'OBReadTransaction6' }),
)

export type OBReadTransaction6 = v.InferOutput<typeof OBReadTransaction6Schema>

export const OBScheduledPayment3BasicSchema = v.pipe(
  v.strictObject({
    AccountId: AccountIdSchema,
    DebtorReference: v.optional(DebtorReferenceSchema),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmount1Schema,
    Reference: v.optional(ReferenceSchema),
    ScheduledPaymentDateTime: ScheduledPaymentDateTimeSchema,
    ScheduledPaymentId: v.optional(ScheduledPaymentIdSchema),
    ScheduledType: OBExternalScheduleType1CodeSchema,
  }),
  v.metadata({ ref: 'OBScheduledPayment3Basic' }),
)

export type OBScheduledPayment3Basic = v.InferOutput<typeof OBScheduledPayment3BasicSchema>

export const OBScheduledPayment3DetailSchema = v.pipe(
  v.strictObject({
    AccountId: AccountIdSchema,
    CreditorAccount: OBCashAccount51Schema,
    CreditorAgent: v.optional(OBBranchAndFinancialInstitutionIdentification51Schema),
    DebtorReference: v.optional(DebtorReferenceSchema),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmount1Schema,
    Reference: v.optional(ReferenceSchema),
    ScheduledPaymentDateTime: ScheduledPaymentDateTimeSchema,
    ScheduledPaymentId: v.optional(ScheduledPaymentIdSchema),
    ScheduledType: OBExternalScheduleType1CodeSchema,
  }),
  v.metadata({ ref: 'OBScheduledPayment3Detail' }),
)

export type OBScheduledPayment3Detail = v.InferOutput<typeof OBScheduledPayment3DetailSchema>

export const OBStandingOrder6BasicSchema = v.pipe(
  v.strictObject({
    AccountId: AccountIdSchema,
    FinalPaymentAmount: v.optional(OBActiveOrHistoricCurrencyAndAmount4Schema),
    FinalPaymentDateTime: v.optional(FinalPaymentDateTimeSchema),
    FirstPaymentAmount: v.optional(OBActiveOrHistoricCurrencyAndAmount2Schema),
    FirstPaymentDateTime: v.optional(FirstPaymentDateTimeSchema),
    Frequency: Frequency1Schema,
    LastPaymentAmount: v.optional(OBActiveOrHistoricCurrencyAndAmount11Schema),
    LastPaymentDateTime: v.optional(LastPaymentDateTimeSchema),
    NextPaymentAmount: v.optional(OBActiveOrHistoricCurrencyAndAmount3Schema),
    NextPaymentDateTime: v.optional(NextPaymentDateTimeSchema),
    NumberOfPayments: v.optional(NumberOfPaymentsSchema),
    Reference: v.optional(ReferenceSchema),
    StandingOrderId: v.optional(StandingOrderIdSchema),
    StandingOrderStatusCode: v.optional(OBExternalStandingOrderStatus1CodeSchema),
    SupplementaryData: v.optional(OBSupplementaryData1Schema),
  }),
  v.metadata({ ref: 'OBStandingOrder6Basic' }),
)

export type OBStandingOrder6Basic = v.InferOutput<typeof OBStandingOrder6BasicSchema>

export const OBStandingOrder6DetailSchema = v.pipe(
  v.strictObject({
    AccountId: AccountIdSchema,
    CreditorAccount: OBCashAccount51Schema,
    CreditorAgent: v.optional(OBBranchAndFinancialInstitutionIdentification51Schema),
    FinalPaymentAmount: v.optional(OBActiveOrHistoricCurrencyAndAmount4Schema),
    FinalPaymentDateTime: v.optional(FinalPaymentDateTimeSchema),
    FirstPaymentAmount: v.optional(OBActiveOrHistoricCurrencyAndAmount2Schema),
    FirstPaymentDateTime: v.optional(FirstPaymentDateTimeSchema),
    Frequency: Frequency1Schema,
    LastPaymentAmount: v.optional(OBActiveOrHistoricCurrencyAndAmount11Schema),
    LastPaymentDateTime: v.optional(LastPaymentDateTimeSchema),
    NextPaymentAmount: v.optional(OBActiveOrHistoricCurrencyAndAmount3Schema),
    NextPaymentDateTime: v.optional(NextPaymentDateTimeSchema),
    NumberOfPayments: v.optional(NumberOfPaymentsSchema),
    Reference: v.optional(ReferenceSchema),
    StandingOrderId: v.optional(StandingOrderIdSchema),
    StandingOrderStatusCode: v.optional(OBExternalStandingOrderStatus1CodeSchema),
    SupplementaryData: v.optional(OBSupplementaryData1Schema),
  }),
  v.metadata({ ref: 'OBStandingOrder6Detail' }),
)

export type OBStandingOrder6Detail = v.InferOutput<typeof OBStandingOrder6DetailSchema>

export const OBStatement2BasicSchema = v.pipe(
  v.pipe(
    v.strictObject({
      AccountId: AccountIdSchema,
      CreationDateTime: CreationDateTimeSchema,
      EndDateTime: EndDateTimeSchema,
      StartDateTime: StartDateTimeSchema,
      StatementBenefit: v.optional(
        v.array(
          v.pipe(
            v.object({
              Amount: OBActiveOrHistoricCurrencyAndAmount5Schema,
              Type: OBExternalStatementBenefitType1CodeSchema,
            }),
            v.description(
              'Set of elements used to provide details of a benefit or reward amount for the statement resource.',
            ),
          ),
        ),
      ),
      StatementDateTime: v.optional(
        v.array(
          v.pipe(
            v.object({
              DateTime: DateTimeSchema,
              Type: OBExternalStatementDateTimeType1CodeSchema,
            }),
            v.description(
              'Set of elements used to provide details of a generic date time for the statement resource.',
            ),
          ),
        ),
      ),
      StatementDescription: v.optional(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
            v.description('Other descriptions that may be available for the statement resource.'),
          ),
        ),
      ),
      StatementFee: v.optional(
        v.array(
          v.pipe(
            v.object({
              Amount: OBActiveOrHistoricCurrencyAndAmount6Schema,
              CreditDebitIndicator: OBCreditDebitCode0Schema,
              Description: v.optional(Description1Schema),
              Frequency: v.optional(OBExternalStatementFeeFrequency1CodeSchema),
              Rate: v.optional(OBRate10Schema),
              RateType: v.optional(OBExternalStatementFeeRateType1CodeSchema),
              Type: OBExternalStatementFeeType1CodeSchema,
            }),
            v.description(
              'Set of elements used to provide details of a fee for the statement resource.',
            ),
          ),
        ),
      ),
      StatementId: v.optional(StatementIdSchema),
      StatementInterest: v.optional(
        v.array(
          v.pipe(
            v.object({
              Amount: OBActiveOrHistoricCurrencyAndAmount7Schema,
              CreditDebitIndicator: OBCreditDebitCode0Schema,
              Description: v.optional(Description2Schema),
              Frequency: v.optional(OBExternalStatementInterestFrequency1CodeSchema),
              Rate: v.optional(OBRate11Schema),
              RateType: v.optional(OBExternalStatementInterestRateType1CodeSchema),
              Type: OBExternalStatementInterestType1CodeSchema,
            }),
            v.description(
              'Set of elements used to provide details of a generic interest amount related to the statement resource.',
            ),
          ),
        ),
      ),
      StatementRate: v.optional(
        v.array(
          v.pipe(
            v.object({ Rate: RateSchema, Type: OBExternalStatementRateType1CodeSchema }),
            v.description(
              'Set of elements used to provide details of a generic rate related to the statement resource.',
            ),
          ),
        ),
      ),
      StatementReference: v.optional(StatementReferenceSchema),
      StatementValue: v.optional(
        v.array(
          v.pipe(
            v.object({ Type: OBExternalStatementValueType1CodeSchema, Value: ValueSchema }),
            v.description(
              'Set of elements used to provide details of a generic number value related to the statement resource.',
            ),
          ),
        ),
      ),
      Type: OBExternalStatementType1CodeSchema,
    }),
    v.description('Provides further details on a statement resource.'),
  ),
  v.metadata({ ref: 'OBStatement2Basic' }),
)

export type OBStatement2Basic = v.InferOutput<typeof OBStatement2BasicSchema>

export const OBStatement2DetailSchema = v.pipe(
  v.pipe(
    v.strictObject({
      AccountId: AccountIdSchema,
      CreationDateTime: CreationDateTimeSchema,
      EndDateTime: EndDateTimeSchema,
      StartDateTime: StartDateTimeSchema,
      StatementAmount: v.optional(
        v.array(
          v.pipe(
            v.object({
              Amount: OBActiveOrHistoricCurrencyAndAmount8Schema,
              CreditDebitIndicator: OBCreditDebitCode0Schema,
              Type: OBExternalStatementAmountType1CodeSchema,
            }),
            v.description(
              'Set of elements used to provide details of a generic amount for the statement resource.',
            ),
          ),
        ),
      ),
      StatementBenefit: v.optional(
        v.array(
          v.pipe(
            v.object({
              Amount: OBActiveOrHistoricCurrencyAndAmount5Schema,
              Type: OBExternalStatementBenefitType1CodeSchema,
            }),
            v.description(
              'Set of elements used to provide details of a benefit or reward amount for the statement resource.',
            ),
          ),
        ),
      ),
      StatementDateTime: v.optional(
        v.array(
          v.pipe(
            v.object({
              DateTime: DateTimeSchema,
              Type: OBExternalStatementDateTimeType1CodeSchema,
            }),
            v.description(
              'Set of elements used to provide details of a generic date time for the statement resource.',
            ),
          ),
        ),
      ),
      StatementDescription: v.optional(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
            v.description('Other descriptions that may be available for the statement resource.'),
          ),
        ),
      ),
      StatementFee: v.optional(
        v.array(
          v.pipe(
            v.object({
              Amount: OBActiveOrHistoricCurrencyAndAmount6Schema,
              CreditDebitIndicator: OBCreditDebitCode0Schema,
              Description: v.optional(Description1Schema),
              Frequency: v.optional(OBExternalStatementFeeFrequency1CodeSchema),
              Rate: v.optional(OBRate10Schema),
              RateType: v.optional(OBExternalStatementFeeRateType1CodeSchema),
              Type: OBExternalStatementFeeType1CodeSchema,
            }),
            v.description(
              'Set of elements used to provide details of a fee for the statement resource.',
            ),
          ),
        ),
      ),
      StatementId: v.optional(StatementIdSchema),
      StatementInterest: v.optional(
        v.array(
          v.pipe(
            v.object({
              Amount: OBActiveOrHistoricCurrencyAndAmount7Schema,
              CreditDebitIndicator: OBCreditDebitCode0Schema,
              Description: v.optional(Description2Schema),
              Frequency: v.optional(OBExternalStatementInterestFrequency1CodeSchema),
              Rate: v.optional(OBRate11Schema),
              RateType: v.optional(OBExternalStatementInterestRateType1CodeSchema),
              Type: OBExternalStatementInterestType1CodeSchema,
            }),
            v.description(
              'Set of elements used to provide details of a generic interest amount related to the statement resource.',
            ),
          ),
        ),
      ),
      StatementRate: v.optional(
        v.array(
          v.pipe(
            v.object({ Rate: RateSchema, Type: OBExternalStatementRateType1CodeSchema }),
            v.description(
              'Set of elements used to provide details of a generic rate related to the statement resource.',
            ),
          ),
        ),
      ),
      StatementReference: v.optional(StatementReferenceSchema),
      StatementValue: v.optional(
        v.array(
          v.pipe(
            v.object({ Type: OBExternalStatementValueType1CodeSchema, Value: ValueSchema }),
            v.description(
              'Set of elements used to provide details of a generic number value related to the statement resource.',
            ),
          ),
        ),
      ),
      Type: OBExternalStatementType1CodeSchema,
    }),
    v.description('Provides further details on a statement resource.'),
  ),
  v.metadata({ ref: 'OBStatement2Detail' }),
)

export type OBStatement2Detail = v.InferOutput<typeof OBStatement2DetailSchema>

export const OBTransaction6BasicSchema = v.pipe(
  v.pipe(
    v.strictObject({
      AccountId: AccountIdSchema,
      AddressLine: v.optional(AddressLineSchema),
      Amount: OBActiveOrHistoricCurrencyAndAmount9Schema,
      BankTransactionCode: v.optional(OBBankTransactionCodeStructure1Schema),
      BookingDateTime: BookingDateTimeSchema,
      CardInstrument: v.optional(OBTransactionCardInstrument1Schema),
      ChargeAmount: v.optional(OBActiveOrHistoricCurrencyAndAmount10Schema),
      CreditDebitIndicator: OBCreditDebitCode1Schema,
      CurrencyExchange: v.optional(OBCurrencyExchange5Schema),
      ProprietaryBankTransactionCode: v.optional(ProprietaryBankTransactionCodeStructure1Schema),
      StatementReference: v.optional(v.array(StatementReferenceSchema)),
      Status: OBEntryStatus1CodeSchema,
      SupplementaryData: v.optional(OBSupplementaryData1Schema),
      TransactionId: v.optional(TransactionIdSchema),
      TransactionMutability: v.optional(OBTransactionMutability1CodeSchema),
      TransactionReference: v.optional(TransactionReferenceSchema),
      ValueDateTime: v.optional(ValueDateTimeSchema),
    }),
    v.description('Provides further details on an entry in the report.'),
  ),
  v.metadata({ ref: 'OBTransaction6Basic' }),
)

export type OBTransaction6Basic = v.InferOutput<typeof OBTransaction6BasicSchema>

export const OBTransaction6DetailSchema = v.pipe(
  v.pipe(
    v.strictObject({
      AccountId: AccountIdSchema,
      AddressLine: v.optional(AddressLineSchema),
      Amount: OBActiveOrHistoricCurrencyAndAmount9Schema,
      Balance: v.optional(OBTransactionCashBalanceSchema),
      BankTransactionCode: v.optional(OBBankTransactionCodeStructure1Schema),
      BookingDateTime: BookingDateTimeSchema,
      CardInstrument: v.optional(OBTransactionCardInstrument1Schema),
      ChargeAmount: v.optional(OBActiveOrHistoricCurrencyAndAmount10Schema),
      CreditDebitIndicator: OBCreditDebitCode1Schema,
      CreditorAccount: v.optional(OBCashAccount60Schema),
      CreditorAgent: v.optional(OBBranchAndFinancialInstitutionIdentification61Schema),
      CurrencyExchange: v.optional(OBCurrencyExchange5Schema),
      DebtorAccount: v.optional(OBCashAccount61Schema),
      DebtorAgent: v.optional(OBBranchAndFinancialInstitutionIdentification62Schema),
      MerchantDetails: v.optional(OBMerchantDetails1Schema),
      ProprietaryBankTransactionCode: v.optional(ProprietaryBankTransactionCodeStructure1Schema),
      StatementReference: v.optional(v.array(StatementReferenceSchema)),
      Status: OBEntryStatus1CodeSchema,
      SupplementaryData: v.optional(OBSupplementaryData1Schema),
      TransactionId: v.optional(TransactionIdSchema),
      TransactionInformation: v.optional(TransactionInformationSchema),
      TransactionMutability: v.optional(OBTransactionMutability1CodeSchema),
      TransactionReference: v.optional(TransactionReferenceSchema),
      ValueDateTime: v.optional(ValueDateTimeSchema),
    }),
    v.description('Provides further details on an entry in the report.'),
  ),
  v.metadata({ ref: 'OBTransaction6Detail' }),
)

export type OBTransaction6Detail = v.InferOutput<typeof OBTransaction6DetailSchema>

export const AccountIdParamsSchema = resolver(v.string())
export const AuthorizationParamsSchema = resolver(v.string())
export const ConsentIdParamsSchema = resolver(v.string())
export const FromBookingDateTimeParamParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const FromStatementDateTimeParamParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const StatementIdParamsSchema = resolver(v.string())
export const ToBookingDateTimeParamParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const ToStatementDateTimeParamParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const XCustomerUserAgentParamsSchema = resolver(v.string())
export const XFapiAuthDateParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
    ),
  ),
)
export const XFapiCustomerIpAddressParamsSchema = resolver(v.string())
export const XFapiInteractionIdParamsSchema = resolver(v.string())
export const XIdempotencyKeyParamsSchema = resolver(
  v.pipe(v.string(), v.regex(/^(?!\s)(.*)(\S)$/), v.maxCodePoints(40)),
)
export const XJwsSignatureParamsSchema = resolver(v.string())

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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
    },
  },
}
export const _204AccountAccessConsentsConsentIdDeletedResponse = {
  description: 'Account Access Consents Deleted',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
    },
  },
}
export const _401ErrorResponse = {
  description: 'Unauthorized',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
    },
  },
}
export const _404ErrorResponse = {
  description: 'Not found',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(v.string()),
    },
  },
}
export const _405ErrorResponse = {
  description: 'Method Not Allowed',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(v.string()),
    },
  },
}
export const _406ErrorResponse = {
  description: 'Not Acceptable',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(v.string()),
    },
  },
}
export const _415ErrorResponse = {
  description: 'Unsupported Media Type',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(v.string()),
    },
  },
}
export const _429ErrorResponse = {
  description: 'Too Many Requests',
  headers: {
    'Retry-After': {
      description: 'Number in seconds to wait',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
    },
  },
}
