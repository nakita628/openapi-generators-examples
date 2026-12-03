import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DateSchema = type({
  'day?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
  ),
  'month?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
  ),
  'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
  ),
}).describe(
  'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
)

export type Date = typeof DateSchema.infer

export const FlightSchema = type({
  'departureDate?': DateSchema.describe(
    'Required. Date of the flight in the time zone of the origin airport. Must be a date in the present or future.',
  ),
  'destination?': type('string').describe(
    'Required. IATA airport code for flight destination, e.g. "JFK".',
  ),
  'flightNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. Flight number, e.g. 324.',
  ),
  'operatingCarrierCode?': type('string').describe('Required. IATA carrier code, e.g. "AA".'),
  'origin?': type('string').describe('Required. IATA airport code for flight origin, e.g. "LHR".'),
}).describe('All details related to a single request item for a direct flight emission estimates.')

export type Flight = typeof FlightSchema.infer

export const ComputeFlightEmissionsRequestSchema = type({
  'flights?': type(FlightSchema)
    .array()
    .describe('Required. Direct flights to return emission estimates for.'),
}).describe('Input definition for the ComputeFlightEmissions request.')

export type ComputeFlightEmissionsRequest = typeof ComputeFlightEmissionsRequestSchema.infer

export const EmissionsGramsPerPaxSchema = type({
  'business?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Emissions for one passenger in business class in grams. This field is always computed and populated, regardless of whether the aircraft has business class seats or not.',
  ),
  'economy?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Emissions for one passenger in economy class in grams. This field is always computed and populated, regardless of whether the aircraft has economy class seats or not.',
  ),
  'first?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Emissions for one passenger in first class in grams. This field is always computed and populated, regardless of whether the aircraft has first class seats or not.',
  ),
  'premiumEconomy?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Emissions for one passenger in premium economy class in grams. This field is always computed and populated, regardless of whether the aircraft has premium economy class seats or not.',
  ),
}).describe('Grouped emissions per seating class results.')

export type EmissionsGramsPerPax = typeof EmissionsGramsPerPaxSchema.infer

export const FlightWithEmissionsSchema = type({
  'emissionsGramsPerPax?': EmissionsGramsPerPaxSchema.describe(
    'Optional. Per-passenger emission estimate numbers. Will not be present if emissions could not be computed. For the list of reasons why emissions could not be computed, see ComputeFlightEmissions.',
  ),
  'flight?': FlightSchema.describe(
    'Required. Matches the flight identifiers in the request. Note: all IATA codes are capitalized.',
  ),
}).describe('Direct flight with emission estimates.')

export type FlightWithEmissions = typeof FlightWithEmissionsSchema.infer

export const ModelVersionSchema = type({
  'dated?': type('string').describe(
    'Dated versions: Model datasets are recreated with refreshed input data but no change to the algorithms regularly.',
  ),
  'major?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Major versions: Major changes to methodology (e.g. adding new data sources to the model that lead to major output changes). Such changes will be infrequent and announced well in advance. Might involve API version changes, which will respect guidelines in https://cloud.google.com/endpoints/docs/openapi/versioning-an-api#backwards-incompatible',
  ),
  'minor?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Minor versions: Changes to the model that, while being consistent across schema versions, change the model parameters or implementation.',
  ),
  'patch?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Patch versions: Implementation changes meant to address bugs or inaccuracies in the model implementation.',
  ),
}).describe(
  'Travel Impact Model version. For more information about the model versioning see https://github.com/google/travel-impact-model/#versioning.',
)

export type ModelVersion = typeof ModelVersionSchema.infer

export const ComputeFlightEmissionsResponseSchema = type({
  'flightEmissions?': type(FlightWithEmissionsSchema)
    .array()
    .describe('List of flight legs with emission estimates.'),
  'modelVersion?': ModelVersionSchema.describe(
    'The model version under which emission estimates for all flights in this response were computed.',
  ),
}).describe('Output definition for the ComputeFlightEmissions response.')

export type ComputeFlightEmissionsResponse = typeof ComputeFlightEmissionsResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const postV1FlightsComputeFlightEmissionsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ComputeFlightEmissionsRequestSchema['~standard'] },
  response: { '~standard': ComputeFlightEmissionsResponseSchema['~standard'] },
})
