import * as v from 'valibot'

export const CalculateItineraryProgramResultSchema = v.pipe(
  v.partial(
    v.object({
      airlines: v.pipe(
        v.nullable(v.array(v.string())),
        v.description(
          'Two-letter IATA carrier codes that are associated with the frequent flyer program.',
        ),
      ),
      id: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Unique identifier for the frequent flyer program. See <code>Programs</code> API.',
        ),
      ),
      name: v.pipe(
        v.nullable(v.string()),
        v.description('Frequent flyer program name. See <code>Programs</code> API.'),
      ),
      revenueBased: v.pipe(
        v.boolean(),
        v.description('Indicates that the itinerary includes revenue-based miles earnings.'),
      ),
      unpublished: v.pipe(
        v.boolean(),
        v.description(
          'Indicates that the itinerary may be missing miles due to unpublished earning rates from the program.',
        ),
      ),
      value: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total redeemable miles or points earned for the frequent flyer program.'),
      ),
    }),
  ),
  v.metadata({ ref: 'CalculateItineraryProgramResult' }),
)

export type CalculateItineraryProgramResult = v.InferOutput<
  typeof CalculateItineraryProgramResultSchema
>

export const CalculateItineraryResultSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.nullable(v.string()),
        v.description('Unique identifier provided for this itinerary.'),
      ),
      totals: v.pipe(
        v.nullable(v.array(CalculateItineraryProgramResultSchema)),
        v.description('Total miles earned for each frequent flyer program.'),
      ),
    }),
  ),
  v.metadata({ ref: 'CalculateItineraryResult' }),
)

export type CalculateItineraryResult = v.InferOutput<typeof CalculateItineraryResultSchema>

export const CalculateResultSchema = v.pipe(
  v.partial(
    v.object({
      errorMessage: v.pipe(
        v.nullable(v.string()),
        v.description('Error message if the API call was not successful.'),
      ),
      success: v.pipe(v.boolean(), v.description('Indicates whether the API call was successful.')),
      value: CalculateItineraryResultSchema,
    }),
  ),
  v.metadata({ ref: 'CalculateResult' }),
)

export type CalculateResult = v.InferOutput<typeof CalculateResultSchema>

export const SegmentSchema = v.pipe(
  v.object({
    bookingClass: v.pipe(
      v.string(),
      v.description(
        'Single-letter booking class used to determine the earning rate for the flight segment.',
      ),
    ),
    carrier: v.pipe(
      v.string(),
      v.description(
        'Two-letter IATA carrier code for the marketing airline.  This is used to determine which earnings chart will be applied for this segment.\r\nNOTE: Frequent flyer programs based on operating carrier, including but not limited to Star Alliance carriers, cannot be reliably mapped to a booking class and will not be accurately reflected in this API.',
      ),
    ),
    departure: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The date on the flight will depart from the origin to go to the destination.  This is used to determine which earnings chart will be in effect at time of departure.',
        ),
      ),
    ),
    destination: v.pipe(
      v.string(),
      v.description('Three-letter IATA airport code to which the flight is going.'),
    ),
    distance: v.optional(
      v.pipe(
        v.nullable(v.number()),
        v.description(
          'The number of miles for this flight segment.  Otherwise, distance is calculated using the great-circle distance between the origin and destination and may not match other data sources exactly.',
        ),
      ),
    ),
    flightNumber: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description(
          'The airline identifier for the flight segment, most commonly (but not always) a number and is used for earning charts that are restricted to specific flight numbers.',
        ),
      ),
    ),
    operatingCarrier: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Two-letter IATA carrier code for the operating airline.  This value is only used when earning is based on marketing carrier but restricted to a specific operating carrier.  Leaving this value blank will assume the flight is operated by the marketing carrier.',
        ),
      ),
    ),
    origin: v.pipe(
      v.string(),
      v.description('Three-letter IATA airport code from which the flight will depart.'),
    ),
  }),
  v.metadata({ ref: 'Segment' }),
)

export type Segment = v.InferOutput<typeof SegmentSchema>

export const ItinerarySchema = v.pipe(
  v.object({
    baseFareUSD: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Amount in USD that will be used to calculate revenue program mileage earning.  This amount should generally include carrier imposed surcharges but exclude other taxes. Default is 0.',
        ),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Unique identifier for this itinerary that will be passed back to help correlate a result.',
        ),
      ),
    ),
    segments: v.pipe(
      v.array(SegmentSchema),
      v.description('Every flight transfer or stopover should be considered a separate segment.'),
    ),
    ticketingCarrier: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Two-letter IATA carrier code for the ticketing or plating airline.  This is used for revenue programs (i.e. UA, DL, B6).  Leaving this value blank will exclude revenue programs.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'Itinerary' }),
)

export type Itinerary = v.InferOutput<typeof ItinerarySchema>

export const ProgramSchema = v.pipe(
  v.partial(
    v.object({
      airlines: v.pipe(
        v.nullable(v.array(v.string())),
        v.description(
          'Two-letter IATA carrier codes that are associated with the frequent flyer program.',
        ),
      ),
      denomination: v.pipe(
        v.nullable(v.string()),
        v.description('Name of the unit of a mile or point.'),
      ),
      fullName: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Full name of the frequent flyer program including the airline, if applicable.',
        ),
      ),
      id: v.pipe(
        v.nullable(v.string()),
        v.description('Unique identifier for the frequent flyer program.'),
      ),
      programName: v.pipe(
        v.nullable(v.string()),
        v.description('Name of the frequent flyer program.'),
      ),
      tierNames: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('Name of each tier level for the frequent flyer program.'),
      ),
    }),
  ),
  v.metadata({ ref: 'Program' }),
)

export type Program = v.InferOutput<typeof ProgramSchema>

export const ApiKeySecurityScheme = {
  description: 'Subscribers only',
  in: 'header',
  name: 'Authorization-Token',
  type: 'apiKey',
}
