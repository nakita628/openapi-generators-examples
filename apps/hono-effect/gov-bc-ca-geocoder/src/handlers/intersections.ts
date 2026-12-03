import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const intersectionsHandler = new Hono()
  .get(
    '/intersections/near.:outputFormat',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outputFormat: Schema.Literals([
            'json',
            'geojson',
            'xhtml',
            'kml',
            'gml',
            'csv',
            'shpz',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('json'))),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          point: Schema.String,
          maxDistance: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          outputSRS: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(
              Schema.decodeTo(
                Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911]),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          minDegree: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(2))),
          maxDegree: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/intersections/nearest.:outputFormat',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outputFormat: Schema.Literals([
            'json',
            'geojson',
            'xhtml',
            'kml',
            'gml',
            'csv',
            'shpz',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('json'))),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          point: Schema.String,
          maxDistance: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          outputSRS: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(
              Schema.decodeTo(
                Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911]),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
          minDegree: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(2))),
          maxDegree: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/intersections/within.:outputFormat',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outputFormat: Schema.Literals([
            'json',
            'geojson',
            'xhtml',
            'kml',
            'gml',
            'csv',
            'shpz',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('json'))),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bbox: Schema.String,
          outputSRS: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(
              Schema.decodeTo(
                Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911]),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(200))),
          minDegree: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(2))),
          maxDegree: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/intersections/:intersectionID.:outputFormat',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          intersectionID: Schema.String,
          outputFormat: Schema.Literals([
            'json',
            'geojson',
            'xhtml',
            'kml',
            'gml',
            'csv',
            'shpz',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('json'))),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outputSRS: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(
              Schema.decodeTo(
                Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911]),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
