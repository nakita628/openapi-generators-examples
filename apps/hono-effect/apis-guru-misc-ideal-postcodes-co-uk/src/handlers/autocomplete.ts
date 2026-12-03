import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ApiKeyParamSchema,
  BiasCountryParamSchema,
  BiasIpParamSchema,
  BiasLonLatParamSchema,
  BiasPostcodeAreaParamSchema,
  BiasPostcodeOutwardParamSchema,
  BiasPostcodeParamSchema,
  BiasPostcodeSectorParamSchema,
  BiasPosttownParamSchema,
  BiasThoroughfareParamSchema,
  BoxParamSchema,
  ContextSchema,
  CountryParamSchema,
  PostTownParamSchema,
  PostcodeAreaParamSchema,
  PostcodeOutwardParamSchema,
  PostcodeParamSchema,
  PostcodeSectorParamSchema,
  PostcodeTypeParamSchema,
  SmallUserParamSchema,
} from '../components'

export const autocompleteHandler = new Hono()
  .get(
    '/autocomplete/addresses',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(ApiKeyParamSchema),
          query: Schema.optionalKey(Schema.String),
          context: Schema.optionalKey(ContextSchema),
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
          bias_ip: Schema.optionalKey(BiasIpParamSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/autocomplete/addresses/:address/gbr',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.optionalKey(ApiKeyParamSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/autocomplete/addresses/:address/usa',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.optionalKey(ApiKeyParamSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
