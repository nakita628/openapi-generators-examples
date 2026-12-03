import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const DateSchema = z
  .object({
    day: z
      .int32()
      .meta({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      })
      .exactOptional(),
    month: z
      .int32()
      .meta({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      })
      .exactOptional(),
    year: z
      .int32()
      .meta({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  })
  .meta({ ref: 'Date' })

export type Date = z.infer<typeof DateSchema>

export const FlightSchema = z
  .object({
    departureDate: DateSchema.meta({
      description:
        'Required. Date of the flight in the time zone of the origin airport. Must be a date in the present or future.',
    }).exactOptional(),
    destination: z
      .string()
      .meta({ description: 'Required. IATA airport code for flight destination, e.g. "JFK".' })
      .exactOptional(),
    flightNumber: z
      .int32()
      .meta({ description: 'Required. Flight number, e.g. 324.' })
      .exactOptional(),
    operatingCarrierCode: z
      .string()
      .meta({ description: 'Required. IATA carrier code, e.g. "AA".' })
      .exactOptional(),
    origin: z
      .string()
      .meta({ description: 'Required. IATA airport code for flight origin, e.g. "LHR".' })
      .exactOptional(),
  })
  .meta({
    description:
      'All details related to a single request item for a direct flight emission estimates.',
  })
  .meta({ ref: 'Flight' })

export type Flight = z.infer<typeof FlightSchema>

export const ComputeFlightEmissionsRequestSchema = z
  .object({
    flights: z
      .array(FlightSchema)
      .meta({ description: 'Required. Direct flights to return emission estimates for.' })
      .exactOptional(),
  })
  .meta({ description: 'Input definition for the ComputeFlightEmissions request.' })
  .meta({ ref: 'ComputeFlightEmissionsRequest' })

export type ComputeFlightEmissionsRequest = z.infer<typeof ComputeFlightEmissionsRequestSchema>

export const EmissionsGramsPerPaxSchema = z
  .object({
    business: z
      .int32()
      .meta({
        description:
          'Emissions for one passenger in business class in grams. This field is always computed and populated, regardless of whether the aircraft has business class seats or not.',
      })
      .exactOptional(),
    economy: z
      .int32()
      .meta({
        description:
          'Emissions for one passenger in economy class in grams. This field is always computed and populated, regardless of whether the aircraft has economy class seats or not.',
      })
      .exactOptional(),
    first: z
      .int32()
      .meta({
        description:
          'Emissions for one passenger in first class in grams. This field is always computed and populated, regardless of whether the aircraft has first class seats or not.',
      })
      .exactOptional(),
    premiumEconomy: z
      .int32()
      .meta({
        description:
          'Emissions for one passenger in premium economy class in grams. This field is always computed and populated, regardless of whether the aircraft has premium economy class seats or not.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Grouped emissions per seating class results.' })
  .meta({ ref: 'EmissionsGramsPerPax' })

export type EmissionsGramsPerPax = z.infer<typeof EmissionsGramsPerPaxSchema>

export const FlightWithEmissionsSchema = z
  .object({
    emissionsGramsPerPax: EmissionsGramsPerPaxSchema.meta({
      description:
        'Optional. Per-passenger emission estimate numbers. Will not be present if emissions could not be computed. For the list of reasons why emissions could not be computed, see ComputeFlightEmissions.',
    }).exactOptional(),
    flight: FlightSchema.meta({
      description:
        'Required. Matches the flight identifiers in the request. Note: all IATA codes are capitalized.',
    }).exactOptional(),
  })
  .meta({ description: 'Direct flight with emission estimates.' })
  .meta({ ref: 'FlightWithEmissions' })

export type FlightWithEmissions = z.infer<typeof FlightWithEmissionsSchema>

export const ModelVersionSchema = z
  .object({
    dated: z
      .string()
      .meta({
        description:
          'Dated versions: Model datasets are recreated with refreshed input data but no change to the algorithms regularly.',
      })
      .exactOptional(),
    major: z
      .int32()
      .meta({
        description:
          'Major versions: Major changes to methodology (e.g. adding new data sources to the model that lead to major output changes). Such changes will be infrequent and announced well in advance. Might involve API version changes, which will respect guidelines in https://cloud.google.com/endpoints/docs/openapi/versioning-an-api#backwards-incompatible',
      })
      .exactOptional(),
    minor: z
      .int32()
      .meta({
        description:
          'Minor versions: Changes to the model that, while being consistent across schema versions, change the model parameters or implementation.',
      })
      .exactOptional(),
    patch: z
      .int32()
      .meta({
        description:
          'Patch versions: Implementation changes meant to address bugs or inaccuracies in the model implementation.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Travel Impact Model version. For more information about the model versioning see https://github.com/google/travel-impact-model/#versioning.',
  })
  .meta({ ref: 'ModelVersion' })

export type ModelVersion = z.infer<typeof ModelVersionSchema>

export const ComputeFlightEmissionsResponseSchema = z
  .object({
    flightEmissions: z
      .array(FlightWithEmissionsSchema)
      .meta({ description: 'List of flight legs with emission estimates.' })
      .exactOptional(),
    modelVersion: ModelVersionSchema.meta({
      description:
        'The model version under which emission estimates for all flights in this response were computed.',
    }).exactOptional(),
  })
  .meta({ description: 'Output definition for the ComputeFlightEmissions response.' })
  .meta({ ref: 'ComputeFlightEmissionsResponse' })

export type ComputeFlightEmissionsResponse = z.infer<typeof ComputeFlightEmissionsResponseSchema>

export const XgafvParamsSchema = resolver(z.enum(['1', '2']))
export const AccessTokenParamsSchema = resolver(z.string())
export const AltParamsSchema = resolver(z.enum(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(z.string())
export const FieldsParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const OauthTokenParamsSchema = resolver(z.string())
export const PrettyPrintParamsSchema = resolver(z.stringbool())
export const QuotaUserParamsSchema = resolver(z.string())
export const UploadTypeParamsSchema = resolver(z.string())
export const UploadProtocolParamsSchema = resolver(z.string())
