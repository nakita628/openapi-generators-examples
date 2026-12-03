import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const DateSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
    }),
  ),
  month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
    }),
  ),
}).annotate({
  description:
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
})

export type Date = Schema.Schema.Type<typeof DateSchema>

export const FlightSchema = Schema.Struct({
  departureDate: Schema.optionalKey(
    DateSchema.annotate({
      description:
        'Required. Date of the flight in the time zone of the origin airport. Must be a date in the present or future.',
    }),
  ),
  destination: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. IATA airport code for flight destination, e.g. "JFK".',
    }),
  ),
  flightNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Required. Flight number, e.g. 324.',
    }),
  ),
  operatingCarrierCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. IATA carrier code, e.g. "AA".' }),
  ),
  origin: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. IATA airport code for flight origin, e.g. "LHR".',
    }),
  ),
}).annotate({
  description:
    'All details related to a single request item for a direct flight emission estimates.',
})

export type Flight = Schema.Schema.Type<typeof FlightSchema>

export const ComputeFlightEmissionsRequestSchema = Schema.Struct({
  flights: Schema.optionalKey(
    Schema.Array(FlightSchema).annotate({
      description: 'Required. Direct flights to return emission estimates for.',
    }),
  ),
}).annotate({ description: 'Input definition for the ComputeFlightEmissions request.' })

export type ComputeFlightEmissionsRequest = Schema.Schema.Type<
  typeof ComputeFlightEmissionsRequestSchema
>

export const EmissionsGramsPerPaxSchema = Schema.Struct({
  business: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Emissions for one passenger in business class in grams. This field is always computed and populated, regardless of whether the aircraft has business class seats or not.',
    }),
  ),
  economy: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Emissions for one passenger in economy class in grams. This field is always computed and populated, regardless of whether the aircraft has economy class seats or not.',
    }),
  ),
  first: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Emissions for one passenger in first class in grams. This field is always computed and populated, regardless of whether the aircraft has first class seats or not.',
    }),
  ),
  premiumEconomy: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Emissions for one passenger in premium economy class in grams. This field is always computed and populated, regardless of whether the aircraft has premium economy class seats or not.',
    }),
  ),
}).annotate({ description: 'Grouped emissions per seating class results.' })

export type EmissionsGramsPerPax = Schema.Schema.Type<typeof EmissionsGramsPerPaxSchema>

export const FlightWithEmissionsSchema = Schema.Struct({
  emissionsGramsPerPax: Schema.optionalKey(
    EmissionsGramsPerPaxSchema.annotate({
      description:
        'Optional. Per-passenger emission estimate numbers. Will not be present if emissions could not be computed. For the list of reasons why emissions could not be computed, see ComputeFlightEmissions.',
    }),
  ),
  flight: Schema.optionalKey(
    FlightSchema.annotate({
      description:
        'Required. Matches the flight identifiers in the request. Note: all IATA codes are capitalized.',
    }),
  ),
}).annotate({ description: 'Direct flight with emission estimates.' })

export type FlightWithEmissions = Schema.Schema.Type<typeof FlightWithEmissionsSchema>

export const ModelVersionSchema = Schema.Struct({
  dated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Dated versions: Model datasets are recreated with refreshed input data but no change to the algorithms regularly.',
    }),
  ),
  major: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Major versions: Major changes to methodology (e.g. adding new data sources to the model that lead to major output changes). Such changes will be infrequent and announced well in advance. Might involve API version changes, which will respect guidelines in https://cloud.google.com/endpoints/docs/openapi/versioning-an-api#backwards-incompatible',
    }),
  ),
  minor: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Minor versions: Changes to the model that, while being consistent across schema versions, change the model parameters or implementation.',
    }),
  ),
  patch: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Patch versions: Implementation changes meant to address bugs or inaccuracies in the model implementation.',
    }),
  ),
}).annotate({
  description:
    'Travel Impact Model version. For more information about the model versioning see https://github.com/google/travel-impact-model/#versioning.',
})

export type ModelVersion = Schema.Schema.Type<typeof ModelVersionSchema>

export const ComputeFlightEmissionsResponseSchema = Schema.Struct({
  flightEmissions: Schema.optionalKey(
    Schema.Array(FlightWithEmissionsSchema).annotate({
      description: 'List of flight legs with emission estimates.',
    }),
  ),
  modelVersion: Schema.optionalKey(
    ModelVersionSchema.annotate({
      description:
        'The model version under which emission estimates for all flights in this response were computed.',
    }),
  ),
}).annotate({ description: 'Output definition for the ComputeFlightEmissions response.' })

export type ComputeFlightEmissionsResponse = Schema.Schema.Type<
  typeof ComputeFlightEmissionsResponseSchema
>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const postV1FlightsComputeFlightEmissionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ComputeFlightEmissionsRequestSchema),
  response: Schema.toStandardSchemaV1(ComputeFlightEmissionsResponseSchema),
})
