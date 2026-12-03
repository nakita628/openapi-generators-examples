import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CalculateItineraryProgramResultSchema = type({
  'airlines?': type('string[] | null').describe(
    'Two-letter IATA carrier codes that are associated with the frequent flyer program.',
  ),
  'id?': type('string | null').describe(
    'Unique identifier for the frequent flyer program. See <code>Programs</code> API.',
  ),
  'name?': type('string | null').describe(
    'Frequent flyer program name. See <code>Programs</code> API.',
  ),
  'revenueBased?': type('boolean').describe(
    'Indicates that the itinerary includes revenue-based miles earnings.',
  ),
  'unpublished?': type('boolean').describe(
    'Indicates that the itinerary may be missing miles due to unpublished earning rates from the program.',
  ),
  'value?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total redeemable miles or points earned for the frequent flyer program.',
  ),
})

export type CalculateItineraryProgramResult = typeof CalculateItineraryProgramResultSchema.infer

export const CalculateItineraryResultSchema = type({
  'id?': type('string | null').describe('Unique identifier provided for this itinerary.'),
  'totals?': type(type(CalculateItineraryProgramResultSchema).array())
    .or('null')
    .describe('Total miles earned for each frequent flyer program.'),
})

export type CalculateItineraryResult = typeof CalculateItineraryResultSchema.infer

export const CalculateResultSchema = type({
  'errorMessage?': type('string | null').describe(
    'Error message if the API call was not successful.',
  ),
  'success?': type('boolean').describe('Indicates whether the API call was successful.'),
  'value?': CalculateItineraryResultSchema,
})

export type CalculateResult = typeof CalculateResultSchema.infer

export const SegmentSchema = type({
  bookingClass: type('string').describe(
    'Single-letter booking class used to determine the earning rate for the flight segment.',
  ),
  carrier: type('string').describe(
    'Two-letter IATA carrier code for the marketing airline.  This is used to determine which earnings chart will be applied for this segment.\r\nNOTE: Frequent flyer programs based on operating carrier, including but not limited to Star Alliance carriers, cannot be reliably mapped to a booking class and will not be accurately reflected in this API.',
  ),
  'departure?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date on the flight will depart from the origin to go to the destination.  This is used to determine which earnings chart will be in effect at time of departure.',
    ),
  destination: type('string').describe(
    'Three-letter IATA airport code to which the flight is going.',
  ),
  'distance?': type('number | null').describe(
    'The number of miles for this flight segment.  Otherwise, distance is calculated using the great-circle distance between the origin and destination and may not match other data sources exactly.',
  ),
  'flightNumber?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    'The airline identifier for the flight segment, most commonly (but not always) a number and is used for earning charts that are restricted to specific flight numbers.',
  ),
  'operatingCarrier?': type('string | null').describe(
    'Two-letter IATA carrier code for the operating airline.  This value is only used when earning is based on marketing carrier but restricted to a specific operating carrier.  Leaving this value blank will assume the flight is operated by the marketing carrier.',
  ),
  origin: type('string').describe(
    'Three-letter IATA airport code from which the flight will depart.',
  ),
})

export type Segment = typeof SegmentSchema.infer

export const ItinerarySchema = type({
  'baseFareUSD?': type('number').describe(
    'Amount in USD that will be used to calculate revenue program mileage earning.  This amount should generally include carrier imposed surcharges but exclude other taxes. Default is 0.',
  ),
  'id?': type('string | null').describe(
    'Unique identifier for this itinerary that will be passed back to help correlate a result.',
  ),
  segments: type(SegmentSchema)
    .array()
    .describe('Every flight transfer or stopover should be considered a separate segment.'),
  'ticketingCarrier?': type('string | null').describe(
    'Two-letter IATA carrier code for the ticketing or plating airline.  This is used for revenue programs (i.e. UA, DL, B6).  Leaving this value blank will exclude revenue programs.',
  ),
})

export type Itinerary = typeof ItinerarySchema.infer

export const ProgramSchema = type({
  'airlines?': type('string[] | null').describe(
    'Two-letter IATA carrier codes that are associated with the frequent flyer program.',
  ),
  'denomination?': type('string | null').describe('Name of the unit of a mile or point.'),
  'fullName?': type('string | null').describe(
    'Full name of the frequent flyer program including the airline, if applicable.',
  ),
  'id?': type('string | null').describe('Unique identifier for the frequent flyer program.'),
  'programName?': type('string | null').describe('Name of the frequent flyer program.'),
  'tierNames?': type('string[] | null').describe(
    'Name of each tier level for the frequent flyer program.',
  ),
})

export type Program = typeof ProgramSchema.infer

export const ApiKeySecurityScheme = {
  description: 'Subscribers only',
  in: 'header',
  name: 'Authorization-Token',
  type: 'apiKey',
}

export const postApi10CalculateHandler = defineHandler({
  json: {
    '~standard': type(type(ItinerarySchema).array())
      .or('null')
      .describe(
        'Collection of <code>Itinerary</code> to allow multiple frequent flyer mile or point calculations at once.',
      )['~standard'],
  },
  response: { '~standard': type(CalculateResultSchema).array()['~standard'] },
})

export const getApi10ProgramsHandler = defineHandler({
  response: { '~standard': type(ProgramSchema).array()['~standard'] },
})
