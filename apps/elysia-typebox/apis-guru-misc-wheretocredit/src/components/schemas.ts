import { t } from 'elysia'

export const CalculateItineraryProgramResultSchema = t.Object({
  airlines: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          'Two-letter IATA carrier codes that are associated with the frequent flyer program.',
      }),
      t.Null(),
    ]),
  ),
  id: t.Optional(
    t.Union([
      t.String({
        description:
          'Unique identifier for the frequent flyer program. See <code>Programs</code> API.',
      }),
      t.Null(),
    ]),
  ),
  name: t.Optional(
    t.Union([
      t.String({ description: 'Frequent flyer program name. See <code>Programs</code> API.' }),
      t.Null(),
    ]),
  ),
  revenueBased: t.Optional(
    t.Boolean({
      description: 'Indicates that the itinerary includes revenue-based miles earnings.',
    }),
  ),
  unpublished: t.Optional(
    t.Boolean({
      description:
        'Indicates that the itinerary may be missing miles due to unpublished earning rates from the program.',
    }),
  ),
  value: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total redeemable miles or points earned for the frequent flyer program.',
    }),
  ),
})

export const CalculateItineraryResultSchema = t.Object({
  id: t.Optional(
    t.Union([
      t.String({ description: 'Unique identifier provided for this itinerary.' }),
      t.Null(),
    ]),
  ),
  totals: t.Optional(
    t.Union([
      t.Array(CalculateItineraryProgramResultSchema, {
        description: 'Total miles earned for each frequent flyer program.',
      }),
      t.Null(),
    ]),
  ),
})

export const CalculateResultSchema = t.Object({
  errorMessage: t.Optional(
    t.Union([
      t.String({ description: 'Error message if the API call was not successful.' }),
      t.Null(),
    ]),
  ),
  success: t.Optional(t.Boolean({ description: 'Indicates whether the API call was successful.' })),
  value: t.Optional(CalculateItineraryResultSchema),
})

export const SegmentSchema = t.Object({
  bookingClass: t.String({
    description:
      'Single-letter booking class used to determine the earning rate for the flight segment.',
  }),
  carrier: t.String({
    description:
      'Two-letter IATA carrier code for the marketing airline.  This is used to determine which earnings chart will be applied for this segment.\r\nNOTE: Frequent flyer programs based on operating carrier, including but not limited to Star Alliance carriers, cannot be reliably mapped to a booking class and will not be accurately reflected in this API.',
  }),
  departure: t.Optional(
    t.Union([
      t.Date({
        description:
          'The date on the flight will depart from the origin to go to the destination.  This is used to determine which earnings chart will be in effect at time of departure.',
      }),
      t.Null(),
    ]),
  ),
  destination: t.String({
    description: 'Three-letter IATA airport code to which the flight is going.',
  }),
  distance: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        description:
          'The number of miles for this flight segment.  Otherwise, distance is calculated using the great-circle distance between the origin and destination and may not match other data sources exactly.',
      }),
      t.Null(),
    ]),
  ),
  flightNumber: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The airline identifier for the flight segment, most commonly (but not always) a number and is used for earning charts that are restricted to specific flight numbers.',
      }),
      t.Null(),
    ]),
  ),
  operatingCarrier: t.Optional(
    t.Union([
      t.String({
        description:
          'Two-letter IATA carrier code for the operating airline.  This value is only used when earning is based on marketing carrier but restricted to a specific operating carrier.  Leaving this value blank will assume the flight is operated by the marketing carrier.',
      }),
      t.Null(),
    ]),
  ),
  origin: t.String({
    description: 'Three-letter IATA airport code from which the flight will depart.',
  }),
})

export const ItinerarySchema = t.Object({
  baseFareUSD: t.Optional(
    t.Number({
      format: 'double',
      description:
        'Amount in USD that will be used to calculate revenue program mileage earning.  This amount should generally include carrier imposed surcharges but exclude other taxes. Default is 0.',
    }),
  ),
  id: t.Optional(
    t.Union([
      t.String({
        description:
          'Unique identifier for this itinerary that will be passed back to help correlate a result.',
      }),
      t.Null(),
    ]),
  ),
  segments: t.Array(SegmentSchema, {
    description: 'Every flight transfer or stopover should be considered a separate segment.',
  }),
  ticketingCarrier: t.Optional(
    t.Union([
      t.String({
        description:
          'Two-letter IATA carrier code for the ticketing or plating airline.  This is used for revenue programs (i.e. UA, DL, B6).  Leaving this value blank will exclude revenue programs.',
      }),
      t.Null(),
    ]),
  ),
})

export const ProgramSchema = t.Object({
  airlines: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          'Two-letter IATA carrier codes that are associated with the frequent flyer program.',
      }),
      t.Null(),
    ]),
  ),
  denomination: t.Optional(
    t.Union([t.String({ description: 'Name of the unit of a mile or point.' }), t.Null()]),
  ),
  fullName: t.Optional(
    t.Union([
      t.String({
        description:
          'Full name of the frequent flyer program including the airline, if applicable.',
      }),
      t.Null(),
    ]),
  ),
  id: t.Optional(
    t.Union([
      t.String({ description: 'Unique identifier for the frequent flyer program.' }),
      t.Null(),
    ]),
  ),
  programName: t.Optional(
    t.Union([t.String({ description: 'Name of the frequent flyer program.' }), t.Null()]),
  ),
  tierNames: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description: 'Name of each tier level for the frequent flyer program.',
      }),
      t.Null(),
    ]),
  ),
})
