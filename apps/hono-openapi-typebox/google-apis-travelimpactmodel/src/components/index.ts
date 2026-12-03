import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const DateSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Integer({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: Type.Optional(
      Type.Integer({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: Type.Optional(
      Type.Integer({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    ref: 'Date',
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export type Date = Static<typeof DateSchema>

export const FlightSchema = Type.Object(
  {
    departureDate: Type.Optional(DateSchema),
    destination: Type.Optional(
      Type.String({
        description: 'Required. IATA airport code for flight destination, e.g. "JFK".',
      }),
    ),
    flightNumber: Type.Optional(
      Type.Integer({ description: 'Required. Flight number, e.g. 324.' }),
    ),
    operatingCarrierCode: Type.Optional(
      Type.String({ description: 'Required. IATA carrier code, e.g. "AA".' }),
    ),
    origin: Type.Optional(
      Type.String({ description: 'Required. IATA airport code for flight origin, e.g. "LHR".' }),
    ),
  },
  {
    ref: 'Flight',
    description:
      'All details related to a single request item for a direct flight emission estimates.',
  },
)

export type Flight = Static<typeof FlightSchema>

export const ComputeFlightEmissionsRequestSchema = Type.Object(
  {
    flights: Type.Optional(
      Type.Array(FlightSchema, {
        description: 'Required. Direct flights to return emission estimates for.',
      }),
    ),
  },
  {
    ref: 'ComputeFlightEmissionsRequest',
    description: 'Input definition for the ComputeFlightEmissions request.',
  },
)

export type ComputeFlightEmissionsRequest = Static<typeof ComputeFlightEmissionsRequestSchema>

export const EmissionsGramsPerPaxSchema = Type.Object(
  {
    business: Type.Optional(
      Type.Integer({
        description:
          'Emissions for one passenger in business class in grams. This field is always computed and populated, regardless of whether the aircraft has business class seats or not.',
      }),
    ),
    economy: Type.Optional(
      Type.Integer({
        description:
          'Emissions for one passenger in economy class in grams. This field is always computed and populated, regardless of whether the aircraft has economy class seats or not.',
      }),
    ),
    first: Type.Optional(
      Type.Integer({
        description:
          'Emissions for one passenger in first class in grams. This field is always computed and populated, regardless of whether the aircraft has first class seats or not.',
      }),
    ),
    premiumEconomy: Type.Optional(
      Type.Integer({
        description:
          'Emissions for one passenger in premium economy class in grams. This field is always computed and populated, regardless of whether the aircraft has premium economy class seats or not.',
      }),
    ),
  },
  { ref: 'EmissionsGramsPerPax', description: 'Grouped emissions per seating class results.' },
)

export type EmissionsGramsPerPax = Static<typeof EmissionsGramsPerPaxSchema>

export const FlightWithEmissionsSchema = Type.Object(
  {
    emissionsGramsPerPax: Type.Optional(EmissionsGramsPerPaxSchema),
    flight: Type.Optional(FlightSchema),
  },
  { ref: 'FlightWithEmissions', description: 'Direct flight with emission estimates.' },
)

export type FlightWithEmissions = Static<typeof FlightWithEmissionsSchema>

export const ModelVersionSchema = Type.Object(
  {
    dated: Type.Optional(
      Type.String({
        description:
          'Dated versions: Model datasets are recreated with refreshed input data but no change to the algorithms regularly.',
      }),
    ),
    major: Type.Optional(
      Type.Integer({
        description:
          'Major versions: Major changes to methodology (e.g. adding new data sources to the model that lead to major output changes). Such changes will be infrequent and announced well in advance. Might involve API version changes, which will respect guidelines in https://cloud.google.com/endpoints/docs/openapi/versioning-an-api#backwards-incompatible',
      }),
    ),
    minor: Type.Optional(
      Type.Integer({
        description:
          'Minor versions: Changes to the model that, while being consistent across schema versions, change the model parameters or implementation.',
      }),
    ),
    patch: Type.Optional(
      Type.Integer({
        description:
          'Patch versions: Implementation changes meant to address bugs or inaccuracies in the model implementation.',
      }),
    ),
  },
  {
    ref: 'ModelVersion',
    description:
      'Travel Impact Model version. For more information about the model versioning see https://github.com/google/travel-impact-model/#versioning.',
  },
)

export type ModelVersion = Static<typeof ModelVersionSchema>

export const ComputeFlightEmissionsResponseSchema = Type.Object(
  {
    flightEmissions: Type.Optional(
      Type.Array(FlightWithEmissionsSchema, {
        description: 'List of flight legs with emission estimates.',
      }),
    ),
    modelVersion: Type.Optional(ModelVersionSchema),
  },
  {
    ref: 'ComputeFlightEmissionsResponse',
    description: 'Output definition for the ComputeFlightEmissions response.',
  },
)

export type ComputeFlightEmissionsResponse = Static<typeof ComputeFlightEmissionsResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))
