import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const ogcHandler = new Hono()
  .get('/ogc', (c) => { throw new Error('Not implemented') })
  .get('/ogc/api', (c) => { throw new Error('Not implemented') })
  .get('/ogc/collections', (c) => { throw new Error('Not implemented') })
  .get(
    '/ogc/collections/:collection_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/collections/:collection_id/map',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          width: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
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
                    .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
                ),
              ),
            ),
          ),
          height: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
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
                    .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
                ),
              ),
            ),
          ),
          bbox: Schema.optionalKey(Schema.NullOr(Schema.String)),
          'bbox-crs': Schema.optionalKey(Schema.NullOr(Schema.String)),
          center: Schema.optionalKey(Schema.NullOr(Schema.String)),
          'center-crs': Schema.optionalKey(Schema.NullOr(Schema.String)),
          'scale-denominator': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/collections/:collection_id/tiles',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/collections/:collection_id/tiles/:tile_matrix_set_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ collection_id: Schema.String, tile_matrix_set_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/collections/:collection_id/tiles/:tile_matrix_set_id/:tile_matrix/:tile_row/:tile_col',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_id: Schema.String,
          tile_matrix_set_id: Schema.String,
          tile_matrix: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
          tile_row: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
          tile_col: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ogc/conformance', (c) => { throw new Error('Not implemented') })
  .get(
    '/ogc/map',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          width: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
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
                    .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
                ),
              ),
            ),
          ),
          height: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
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
                    .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
                ),
              ),
            ),
          ),
          bbox: Schema.optionalKey(Schema.NullOr(Schema.String)),
          'bbox-crs': Schema.optionalKey(Schema.NullOr(Schema.String)),
          center: Schema.optionalKey(Schema.NullOr(Schema.String)),
          'center-crs': Schema.optionalKey(Schema.NullOr(Schema.String)),
          'scale-denominator': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          collections: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ogc/map/tiles', (c) => { throw new Error('Not implemented') })
  .get(
    '/ogc/map/tiles/:tile_matrix_set_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tile_matrix_set_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/map/tiles/:tile_matrix_set_id/:tile_matrix/:tile_row/:tile_col',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tile_matrix_set_id: Schema.String,
          tile_matrix: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
          tile_row: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
          tile_col: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ogc/styles', (c) => { throw new Error('Not implemented') })
  .get(
    '/ogc/styles/:style_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ style_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/styles/:style_id/map',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ style_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          width: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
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
                    .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
                ),
              ),
            ),
          ),
          height: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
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
                    .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
                ),
              ),
            ),
          ),
          bbox: Schema.optionalKey(Schema.NullOr(Schema.String)),
          'bbox-crs': Schema.optionalKey(Schema.NullOr(Schema.String)),
          center: Schema.optionalKey(Schema.NullOr(Schema.String)),
          'center-crs': Schema.optionalKey(Schema.NullOr(Schema.String)),
          'scale-denominator': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/styles/:style_id/map/tiles',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ style_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/styles/:style_id/map/tiles/:tile_matrix_set_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ style_id: Schema.String, tile_matrix_set_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/styles/:style_id/map/tiles/:tile_matrix_set_id/:tile_matrix/:tile_row/:tile_col',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          style_id: Schema.String,
          tile_matrix_set_id: Schema.String,
          tile_matrix: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
          tile_row: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
          tile_col: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ogc/tileMatrixSets', (c) => { throw new Error('Not implemented') })
  .get(
    '/ogc/tileMatrixSets/:tile_matrix_set_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tile_matrix_set_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
