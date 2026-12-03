import { Type, type Static } from 'typebox'

export const CalculateItineraryProgramResultSchema = Type.Object(
  {
    airlines: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'Two-letter IATA carrier codes that are associated with the frequent flyer program.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Unique identifier for the frequent flyer program. See <code>Programs</code> API.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Frequent flyer program name. See <code>Programs</code> API.' }),
        Type.Null(),
      ]),
    ),
    revenueBased: Type.Optional(
      Type.Boolean({
        description: 'Indicates that the itinerary includes revenue-based miles earnings.',
      }),
    ),
    unpublished: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that the itinerary may be missing miles due to unpublished earning rates from the program.',
      }),
    ),
    value: Type.Optional(
      Type.Integer({
        description: 'Total redeemable miles or points earned for the frequent flyer program.',
      }),
    ),
  },
  { ref: 'CalculateItineraryProgramResult' },
)

export type CalculateItineraryProgramResult = Static<typeof CalculateItineraryProgramResultSchema>

export const CalculateItineraryResultSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Union([
        Type.String({ description: 'Unique identifier provided for this itinerary.' }),
        Type.Null(),
      ]),
    ),
    totals: Type.Optional(
      Type.Union([
        Type.Array(CalculateItineraryProgramResultSchema, {
          description: 'Total miles earned for each frequent flyer program.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CalculateItineraryResult' },
)

export type CalculateItineraryResult = Static<typeof CalculateItineraryResultSchema>

export const CalculateResultSchema = Type.Object(
  {
    errorMessage: Type.Optional(
      Type.Union([
        Type.String({ description: 'Error message if the API call was not successful.' }),
        Type.Null(),
      ]),
    ),
    success: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the API call was successful.' }),
    ),
    value: Type.Optional(CalculateItineraryResultSchema),
  },
  { ref: 'CalculateResult' },
)

export type CalculateResult = Static<typeof CalculateResultSchema>

export const SegmentSchema = Type.Object(
  {
    bookingClass: Type.String({
      description:
        'Single-letter booking class used to determine the earning rate for the flight segment.',
    }),
    carrier: Type.String({
      description:
        'Two-letter IATA carrier code for the marketing airline.  This is used to determine which earnings chart will be applied for this segment.\r\nNOTE: Frequent flyer programs based on operating carrier, including but not limited to Star Alliance carriers, cannot be reliably mapped to a booking class and will not be accurately reflected in this API.',
    }),
    departure: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date on the flight will depart from the origin to go to the destination.  This is used to determine which earnings chart will be in effect at time of departure.',
        }),
        Type.Null(),
      ]),
    ),
    destination: Type.String({
      description: 'Three-letter IATA airport code to which the flight is going.',
    }),
    distance: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The number of miles for this flight segment.  Otherwise, distance is calculated using the great-circle distance between the origin and destination and may not match other data sources exactly.',
        }),
        Type.Null(),
      ]),
    ),
    flightNumber: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The airline identifier for the flight segment, most commonly (but not always) a number and is used for earning charts that are restricted to specific flight numbers.',
        }),
        Type.Null(),
      ]),
    ),
    operatingCarrier: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Two-letter IATA carrier code for the operating airline.  This value is only used when earning is based on marketing carrier but restricted to a specific operating carrier.  Leaving this value blank will assume the flight is operated by the marketing carrier.',
        }),
        Type.Null(),
      ]),
    ),
    origin: Type.String({
      description: 'Three-letter IATA airport code from which the flight will depart.',
    }),
  },
  { ref: 'Segment' },
)

export type Segment = Static<typeof SegmentSchema>

export const ItinerarySchema = Type.Object(
  {
    baseFareUSD: Type.Optional(
      Type.Number({
        description:
          'Amount in USD that will be used to calculate revenue program mileage earning.  This amount should generally include carrier imposed surcharges but exclude other taxes. Default is 0.',
      }),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Unique identifier for this itinerary that will be passed back to help correlate a result.',
        }),
        Type.Null(),
      ]),
    ),
    segments: Type.Array(SegmentSchema, {
      description: 'Every flight transfer or stopover should be considered a separate segment.',
    }),
    ticketingCarrier: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Two-letter IATA carrier code for the ticketing or plating airline.  This is used for revenue programs (i.e. UA, DL, B6).  Leaving this value blank will exclude revenue programs.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Itinerary' },
)

export type Itinerary = Static<typeof ItinerarySchema>

export const ProgramSchema = Type.Object(
  {
    airlines: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'Two-letter IATA carrier codes that are associated with the frequent flyer program.',
        }),
        Type.Null(),
      ]),
    ),
    denomination: Type.Optional(
      Type.Union([
        Type.String({ description: 'Name of the unit of a mile or point.' }),
        Type.Null(),
      ]),
    ),
    fullName: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Full name of the frequent flyer program including the airline, if applicable.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({ description: 'Unique identifier for the frequent flyer program.' }),
        Type.Null(),
      ]),
    ),
    programName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Name of the frequent flyer program.' }),
        Type.Null(),
      ]),
    ),
    tierNames: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Name of each tier level for the frequent flyer program.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Program' },
)

export type Program = Static<typeof ProgramSchema>

export const ApiKeySecurityScheme = {
  description: 'Subscribers only',
  in: 'header',
  name: 'Authorization-Token',
  type: 'apiKey',
}
