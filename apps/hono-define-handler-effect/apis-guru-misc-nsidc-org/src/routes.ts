import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const getFacetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      searchTerms: Schema.optionalKey(Schema.String),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      startIndex: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      spatial: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('-180.0,-90.0,180.0,90.0')),
      ),
      sortKeys: Schema.Literals([
        'score,,desc',
        'spatial_area,,asc',
        'spatial_area,,desc',
        'temporal_duration,,asc',
        'temporal_duration,,desc',
        'updated,,desc',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('score,,desc'))),
      startDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      endDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      facetFilters: Schema.optionalKey(Schema.String),
      source: Schema.Literals(['NSIDC', 'ADE']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('NSIDC')),
      ),
    }),
  ),
})

export const getOpenSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      searchTerms: Schema.optionalKey(Schema.String),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      startIndex: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      spatial: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('-180.0,-90.0,180.0,90.0')),
      ),
      sortKeys: Schema.Literals([
        'score,,desc',
        'spatial_area,,asc',
        'spatial_area,,desc',
        'temporal_duration,,asc',
        'temporal_duration,,desc',
        'updated,,desc',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('score,,desc'))),
      startDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      endDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      facetFilters: Schema.optionalKey(Schema.String),
      source: Schema.Literals(['NSIDC', 'ADE']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('NSIDC')),
      ),
    }),
  ),
})

export const getOpenSearchDescriptionHandler = defineHandler({})

export const getSuggestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.String,
      source: Schema.Literals(['NSIDC', 'ADE']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('NSIDC')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})
