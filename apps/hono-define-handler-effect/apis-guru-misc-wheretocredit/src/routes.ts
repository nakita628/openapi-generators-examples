import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const CalculateItineraryProgramResultSchema = Schema.Struct({
  airlines: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        'Two-letter IATA carrier codes that are associated with the frequent flyer program.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Unique identifier for the frequent flyer program. See <code>Programs</code> API.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Frequent flyer program name. See <code>Programs</code> API.',
    }),
  ),
  revenueBased: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates that the itinerary includes revenue-based miles earnings.',
    }),
  ),
  unpublished: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates that the itinerary may be missing miles due to unpublished earning rates from the program.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total redeemable miles or points earned for the frequent flyer program.',
    }),
  ),
})

export type CalculateItineraryProgramResult = Schema.Schema.Type<
  typeof CalculateItineraryProgramResultSchema
>

export const CalculateItineraryResultSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Unique identifier provided for this itinerary.',
    }),
  ),
  totals: Schema.optionalKey(
    Schema.NullOr(Schema.Array(CalculateItineraryProgramResultSchema)).annotate({
      description: 'Total miles earned for each frequent flyer program.',
    }),
  ),
})

export type CalculateItineraryResult = Schema.Schema.Type<typeof CalculateItineraryResultSchema>

export const CalculateResultSchema = Schema.Struct({
  errorMessage: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Error message if the API call was not successful.',
    }),
  ),
  success: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates whether the API call was successful.' }),
  ),
  value: Schema.optionalKey(CalculateItineraryResultSchema),
})

export type CalculateResult = Schema.Schema.Type<typeof CalculateResultSchema>

export const SegmentSchema = Schema.Struct({
  bookingClass: Schema.String.annotate({
    description:
      'Single-letter booking class used to determine the earning rate for the flight segment.',
  }),
  carrier: Schema.String.annotate({
    description:
      'Two-letter IATA carrier code for the marketing airline.  This is used to determine which earnings chart will be applied for this segment.\r\nNOTE: Frequent flyer programs based on operating carrier, including but not limited to Star Alliance carriers, cannot be reliably mapped to a booking class and will not be accurately reflected in this API.',
  }),
  departure: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The date on the flight will depart from the origin to go to the destination.  This is used to determine which earnings chart will be in effect at time of departure.',
    }),
  ),
  destination: Schema.String.annotate({
    description: 'Three-letter IATA airport code to which the flight is going.',
  }),
  distance: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'The number of miles for this flight segment.  Otherwise, distance is calculated using the great-circle distance between the origin and destination and may not match other data sources exactly.',
    }),
  ),
  flightNumber: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'The airline identifier for the flight segment, most commonly (but not always) a number and is used for earning charts that are restricted to specific flight numbers.',
    }),
  ),
  operatingCarrier: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Two-letter IATA carrier code for the operating airline.  This value is only used when earning is based on marketing carrier but restricted to a specific operating carrier.  Leaving this value blank will assume the flight is operated by the marketing carrier.',
    }),
  ),
  origin: Schema.String.annotate({
    description: 'Three-letter IATA airport code from which the flight will depart.',
  }),
})

export type Segment = Schema.Schema.Type<typeof SegmentSchema>

export const ItinerarySchema = Schema.Struct({
  baseFareUSD: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Amount in USD that will be used to calculate revenue program mileage earning.  This amount should generally include carrier imposed surcharges but exclude other taxes. Default is 0.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Unique identifier for this itinerary that will be passed back to help correlate a result.',
    }),
  ),
  segments: Schema.Array(SegmentSchema).annotate({
    description: 'Every flight transfer or stopover should be considered a separate segment.',
  }),
  ticketingCarrier: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Two-letter IATA carrier code for the ticketing or plating airline.  This is used for revenue programs (i.e. UA, DL, B6).  Leaving this value blank will exclude revenue programs.',
    }),
  ),
})

export type Itinerary = Schema.Schema.Type<typeof ItinerarySchema>

export const ProgramSchema = Schema.Struct({
  airlines: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        'Two-letter IATA carrier codes that are associated with the frequent flyer program.',
    }),
  ),
  denomination: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Name of the unit of a mile or point.' }),
  ),
  fullName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Full name of the frequent flyer program including the airline, if applicable.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Unique identifier for the frequent flyer program.',
    }),
  ),
  programName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Name of the frequent flyer program.' }),
  ),
  tierNames: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'Name of each tier level for the frequent flyer program.',
    }),
  ),
})

export type Program = Schema.Schema.Type<typeof ProgramSchema>

export const ApiKeySecurityScheme = {
  description: 'Subscribers only',
  in: 'header',
  name: 'Authorization-Token',
  type: 'apiKey',
}

export const postApi10CalculateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.NullOr(Schema.Array(ItinerarySchema)).annotate({
      description:
        'Collection of <code>Itinerary</code> to allow multiple frequent flyer mile or point calculations at once.',
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CalculateResultSchema)),
})

export const getApi10ProgramsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ProgramSchema)),
})
