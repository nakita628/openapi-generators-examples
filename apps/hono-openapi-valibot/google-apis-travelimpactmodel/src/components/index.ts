import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const DateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        day: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
          ),
        ),
        month: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
          ),
        ),
        year: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
    ),
  ),
  v.metadata({ ref: 'Date' }),
)

export type Date = v.InferOutput<typeof DateSchema>

export const FlightSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        departureDate: v.pipe(
          DateSchema,
          v.description(
            'Required. Date of the flight in the time zone of the origin airport. Must be a date in the present or future.',
          ),
        ),
        destination: v.pipe(
          v.string(),
          v.description('Required. IATA airport code for flight destination, e.g. "JFK".'),
        ),
        flightNumber: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Required. Flight number, e.g. 324.'),
        ),
        operatingCarrierCode: v.pipe(
          v.string(),
          v.description('Required. IATA carrier code, e.g. "AA".'),
        ),
        origin: v.pipe(
          v.string(),
          v.description('Required. IATA airport code for flight origin, e.g. "LHR".'),
        ),
      }),
    ),
    v.description(
      'All details related to a single request item for a direct flight emission estimates.',
    ),
  ),
  v.metadata({ ref: 'Flight' }),
)

export type Flight = v.InferOutput<typeof FlightSchema>

export const ComputeFlightEmissionsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        flights: v.pipe(
          v.array(FlightSchema),
          v.description('Required. Direct flights to return emission estimates for.'),
        ),
      }),
    ),
    v.description('Input definition for the ComputeFlightEmissions request.'),
  ),
  v.metadata({ ref: 'ComputeFlightEmissionsRequest' }),
)

export type ComputeFlightEmissionsRequest = v.InferOutput<
  typeof ComputeFlightEmissionsRequestSchema
>

export const EmissionsGramsPerPaxSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        business: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Emissions for one passenger in business class in grams. This field is always computed and populated, regardless of whether the aircraft has business class seats or not.',
          ),
        ),
        economy: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Emissions for one passenger in economy class in grams. This field is always computed and populated, regardless of whether the aircraft has economy class seats or not.',
          ),
        ),
        first: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Emissions for one passenger in first class in grams. This field is always computed and populated, regardless of whether the aircraft has first class seats or not.',
          ),
        ),
        premiumEconomy: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Emissions for one passenger in premium economy class in grams. This field is always computed and populated, regardless of whether the aircraft has premium economy class seats or not.',
          ),
        ),
      }),
    ),
    v.description('Grouped emissions per seating class results.'),
  ),
  v.metadata({ ref: 'EmissionsGramsPerPax' }),
)

export type EmissionsGramsPerPax = v.InferOutput<typeof EmissionsGramsPerPaxSchema>

export const FlightWithEmissionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        emissionsGramsPerPax: v.pipe(
          EmissionsGramsPerPaxSchema,
          v.description(
            'Optional. Per-passenger emission estimate numbers. Will not be present if emissions could not be computed. For the list of reasons why emissions could not be computed, see ComputeFlightEmissions.',
          ),
        ),
        flight: v.pipe(
          FlightSchema,
          v.description(
            'Required. Matches the flight identifiers in the request. Note: all IATA codes are capitalized.',
          ),
        ),
      }),
    ),
    v.description('Direct flight with emission estimates.'),
  ),
  v.metadata({ ref: 'FlightWithEmissions' }),
)

export type FlightWithEmissions = v.InferOutput<typeof FlightWithEmissionsSchema>

export const ModelVersionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dated: v.pipe(
          v.string(),
          v.description(
            'Dated versions: Model datasets are recreated with refreshed input data but no change to the algorithms regularly.',
          ),
        ),
        major: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Major versions: Major changes to methodology (e.g. adding new data sources to the model that lead to major output changes). Such changes will be infrequent and announced well in advance. Might involve API version changes, which will respect guidelines in https://cloud.google.com/endpoints/docs/openapi/versioning-an-api#backwards-incompatible',
          ),
        ),
        minor: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Minor versions: Changes to the model that, while being consistent across schema versions, change the model parameters or implementation.',
          ),
        ),
        patch: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Patch versions: Implementation changes meant to address bugs or inaccuracies in the model implementation.',
          ),
        ),
      }),
    ),
    v.description(
      'Travel Impact Model version. For more information about the model versioning see https://github.com/google/travel-impact-model/#versioning.',
    ),
  ),
  v.metadata({ ref: 'ModelVersion' }),
)

export type ModelVersion = v.InferOutput<typeof ModelVersionSchema>

export const ComputeFlightEmissionsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        flightEmissions: v.pipe(
          v.array(FlightWithEmissionsSchema),
          v.description('List of flight legs with emission estimates.'),
        ),
        modelVersion: v.pipe(
          ModelVersionSchema,
          v.description(
            'The model version under which emission estimates for all flights in this response were computed.',
          ),
        ),
      }),
    ),
    v.description('Output definition for the ComputeFlightEmissions response.'),
  ),
  v.metadata({ ref: 'ComputeFlightEmissionsResponse' }),
)

export type ComputeFlightEmissionsResponse = v.InferOutput<
  typeof ComputeFlightEmissionsResponseSchema
>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())
