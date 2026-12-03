import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  LocationSchema,
  ReverseGeocodeLookupsErrorResponse,
  ReverseGeocodeLookupsResponse,
} from '../components'

export const usReverseGeocodeLookupsHandler = new Hono().post(
  '/us_reverse_geocode_lookups',
  describeRoute({
    operationId: 'reverse_geocode_lookup',
    summary: 'Reverse Geocode Lookup',
    description: 'Reverse geocode a valid US location with a live API key.',
    tags: ['Reverse Geocode Lookups'],
    responses: {
      '200': ReverseGeocodeLookupsResponse,
      default: ReverseGeocodeLookupsErrorResponse,
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(5)))
          .annotate({ jsonSchemaExamples: [5] }),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(LocationSchema)),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        latitude: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                  Schema.isGreaterThanOrEqualTo(-90),
                  Schema.isLessThanOrEqualTo(90),
                ),
            ),
          ),
        ).annotate({
          description:
            'A positive or negative decimal indicating the geographic latitude of the address, specifying the north-to-south position of a location. This should be input with `longitude` to pinpoint locations on a map.\n',
        }),
        longitude: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                  Schema.isGreaterThanOrEqualTo(-180),
                  Schema.isLessThanOrEqualTo(180),
                ),
            ),
          ),
        ).annotate({
          description:
            'A positive or negative decimal indicating the geographic longitude of the address, specifying the north-to-south position of a location. This should be input with `latitude` to pinpoint locations on a map.\n',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
