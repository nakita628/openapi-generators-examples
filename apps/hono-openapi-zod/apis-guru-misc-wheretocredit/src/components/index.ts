import * as z from 'zod'

export const CalculateItineraryProgramResultSchema = z
  .object({
    airlines: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          'Two-letter IATA carrier codes that are associated with the frequent flyer program.',
      })
      .exactOptional(),
    id: z
      .string()
      .nullable()
      .meta({
        description:
          'Unique identifier for the frequent flyer program. See <code>Programs</code> API.',
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'Frequent flyer program name. See <code>Programs</code> API.' })
      .exactOptional(),
    revenueBased: z
      .boolean()
      .meta({ description: 'Indicates that the itinerary includes revenue-based miles earnings.' })
      .exactOptional(),
    unpublished: z
      .boolean()
      .meta({
        description:
          'Indicates that the itinerary may be missing miles due to unpublished earning rates from the program.',
      })
      .exactOptional(),
    value: z
      .int32()
      .meta({
        description: 'Total redeemable miles or points earned for the frequent flyer program.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CalculateItineraryProgramResult' })

export type CalculateItineraryProgramResult = z.infer<typeof CalculateItineraryProgramResultSchema>

export const CalculateItineraryResultSchema = z
  .object({
    id: z
      .string()
      .nullable()
      .meta({ description: 'Unique identifier provided for this itinerary.' })
      .exactOptional(),
    totals: z
      .array(CalculateItineraryProgramResultSchema)
      .nullable()
      .meta({ description: 'Total miles earned for each frequent flyer program.' })
      .exactOptional(),
  })
  .meta({ ref: 'CalculateItineraryResult' })

export type CalculateItineraryResult = z.infer<typeof CalculateItineraryResultSchema>

export const CalculateResultSchema = z
  .object({
    errorMessage: z
      .string()
      .nullable()
      .meta({ description: 'Error message if the API call was not successful.' })
      .exactOptional(),
    success: z
      .boolean()
      .meta({ description: 'Indicates whether the API call was successful.' })
      .exactOptional(),
    value: CalculateItineraryResultSchema.exactOptional(),
  })
  .meta({ ref: 'CalculateResult' })

export type CalculateResult = z.infer<typeof CalculateResultSchema>

export const SegmentSchema = z
  .object({
    bookingClass: z
      .string()
      .meta({
        description:
          'Single-letter booking class used to determine the earning rate for the flight segment.',
      }),
    carrier: z
      .string()
      .meta({
        description:
          'Two-letter IATA carrier code for the marketing airline.  This is used to determine which earnings chart will be applied for this segment.\r\nNOTE: Frequent flyer programs based on operating carrier, including but not limited to Star Alliance carriers, cannot be reliably mapped to a booking class and will not be accurately reflected in this API.',
      }),
    departure: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date on the flight will depart from the origin to go to the destination.  This is used to determine which earnings chart will be in effect at time of departure.',
      })
      .exactOptional(),
    destination: z
      .string()
      .meta({ description: 'Three-letter IATA airport code to which the flight is going.' }),
    distance: z
      .number()
      .nullable()
      .meta({
        description:
          'The number of miles for this flight segment.  Otherwise, distance is calculated using the great-circle distance between the origin and destination and may not match other data sources exactly.',
      })
      .exactOptional(),
    flightNumber: z
      .int32()
      .nullable()
      .meta({
        description:
          'The airline identifier for the flight segment, most commonly (but not always) a number and is used for earning charts that are restricted to specific flight numbers.',
      })
      .exactOptional(),
    operatingCarrier: z
      .string()
      .nullable()
      .meta({
        description:
          'Two-letter IATA carrier code for the operating airline.  This value is only used when earning is based on marketing carrier but restricted to a specific operating carrier.  Leaving this value blank will assume the flight is operated by the marketing carrier.',
      })
      .exactOptional(),
    origin: z
      .string()
      .meta({ description: 'Three-letter IATA airport code from which the flight will depart.' }),
  })
  .meta({ ref: 'Segment' })

export type Segment = z.infer<typeof SegmentSchema>

export const ItinerarySchema = z
  .object({
    baseFareUSD: z
      .number()
      .meta({
        description:
          'Amount in USD that will be used to calculate revenue program mileage earning.  This amount should generally include carrier imposed surcharges but exclude other taxes. Default is 0.',
      })
      .exactOptional(),
    id: z
      .string()
      .nullable()
      .meta({
        description:
          'Unique identifier for this itinerary that will be passed back to help correlate a result.',
      })
      .exactOptional(),
    segments: z
      .array(SegmentSchema)
      .meta({
        description: 'Every flight transfer or stopover should be considered a separate segment.',
      }),
    ticketingCarrier: z
      .string()
      .nullable()
      .meta({
        description:
          'Two-letter IATA carrier code for the ticketing or plating airline.  This is used for revenue programs (i.e. UA, DL, B6).  Leaving this value blank will exclude revenue programs.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Itinerary' })

export type Itinerary = z.infer<typeof ItinerarySchema>

export const ProgramSchema = z
  .object({
    airlines: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          'Two-letter IATA carrier codes that are associated with the frequent flyer program.',
      })
      .exactOptional(),
    denomination: z
      .string()
      .nullable()
      .meta({ description: 'Name of the unit of a mile or point.' })
      .exactOptional(),
    fullName: z
      .string()
      .nullable()
      .meta({
        description:
          'Full name of the frequent flyer program including the airline, if applicable.',
      })
      .exactOptional(),
    id: z
      .string()
      .nullable()
      .meta({ description: 'Unique identifier for the frequent flyer program.' })
      .exactOptional(),
    programName: z
      .string()
      .nullable()
      .meta({ description: 'Name of the frequent flyer program.' })
      .exactOptional(),
    tierNames: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Name of each tier level for the frequent flyer program.' })
      .exactOptional(),
  })
  .meta({ ref: 'Program' })

export type Program = z.infer<typeof ProgramSchema>

export const ApiKeySecurityScheme = {
  description: 'Subscribers only',
  in: 'header',
  name: 'Authorization-Token',
  type: 'apiKey',
}
