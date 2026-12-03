import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const archiveHandler = new Hono()
  .get(
    '/archive/delete',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cid: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/archive/delete/network',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ nid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/archive/export',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.String,
          fmt: Schema.Literals(['kml', 'kml', 'kmzppa', 'shp', 'tiff']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/archive/list',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          n: Schema.optionalKey(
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
              ),
          ),
          e: Schema.optionalKey(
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
              ),
          ),
          s: Schema.optionalKey(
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
              ),
          ),
          w: Schema.optionalKey(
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
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
