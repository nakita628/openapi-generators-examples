import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ApiKeyParamSchema,
  BiasCountryParamSchema,
  BiasLonLatParamSchema,
  BiasPostcodeAreaParamSchema,
  BiasPostcodeOutwardParamSchema,
  BiasPostcodeParamSchema,
  BiasPostcodeSectorParamSchema,
  BiasPosttownParamSchema,
  BiasThoroughfareParamSchema,
  BoxParamSchema,
  CountryParamSchema,
  FilterParamSchema,
  PostTownParamSchema,
  PostcodeAreaParamSchema,
  PostcodeOutwardParamSchema,
  PostcodeParamSchema,
  PostcodeSectorParamSchema,
  PostcodeTypeParamSchema,
  SmallUserParamSchema,
} from '../components'

export const addressesHandler = new Hono().get(
  '/addresses',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        api_key: ApiKeyParamSchema,
        query: Schema.optionalKey(Schema.String),
        limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
          .annotate({
            description:
              'Specifies the maximum number of suggestions to retrieve.\n\nBy default the limit is 10, unless a postcode is queried (then all addresses at that postcode will be returned). Limit can be shortened to `l=`\n',
            jsonSchemaExamples: [5],
          }),
        page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
          .annotate({
            description:
              '0 indexed indicator of the page of results to receive. Virtually all postcode results are returned on page 0. \n\nA small number of Multiple Residence postcodes may need pagination (i.e. have more than 100 premises).\n',
            jsonSchemaExamples: [0],
          }),
        filter: Schema.optionalKey(FilterParamSchema),
        lon: Schema.optionalKey(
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
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isGreaterThanOrEqualTo(-90),
              Schema.isLessThanOrEqualTo(90),
            )
            .annotate({
              description:
                'Longitude query for reverse geocoding.\n\nAn accompanying latitude (lat=) query must be submitted for a valid reverse geocode query.\n',
              jsonSchemaExamples: [-0.12767],
            }),
        ),
        lat: Schema.optionalKey(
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
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isGreaterThanOrEqualTo(-90),
              Schema.isLessThanOrEqualTo(90),
            )
            .annotate({
              description:
                'Latitude query for reverse geocoding.\n\nAn accompanying longitude (lon=) query must be submitted for a valid reverse geocode query.\n',
              jsonSchemaExamples: [51.503541],
            }),
        ),
        postcode_outward: Schema.optionalKey(PostcodeOutwardParamSchema),
        postcode: Schema.optionalKey(PostcodeParamSchema),
        postcode_area: Schema.optionalKey(PostcodeAreaParamSchema),
        postcode_sector: Schema.optionalKey(PostcodeSectorParamSchema),
        post_town: Schema.optionalKey(PostTownParamSchema),
        uprn: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'Filters by UPRN. Does not accept comma separated terms. Only a single term is permitted',
              jsonSchemaExamples: ['100023336956'],
            }),
        ),
        country: Schema.optionalKey(CountryParamSchema),
        postcode_type: Schema.optionalKey(PostcodeTypeParamSchema),
        su_organisation_indicator: Schema.optionalKey(SmallUserParamSchema),
        box: Schema.optionalKey(BoxParamSchema),
        bias_postcode_outward: Schema.optionalKey(BiasPostcodeOutwardParamSchema),
        bias_postcode: Schema.optionalKey(BiasPostcodeParamSchema),
        bias_postcode_area: Schema.optionalKey(BiasPostcodeAreaParamSchema),
        bias_postcode_sector: Schema.optionalKey(BiasPostcodeSectorParamSchema),
        bias_post_town: Schema.optionalKey(BiasPosttownParamSchema),
        bias_thoroughfare: Schema.optionalKey(BiasThoroughfareParamSchema),
        bias_country: Schema.optionalKey(BiasCountryParamSchema),
        bias_lonlat: Schema.optionalKey(BiasLonLatParamSchema),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
