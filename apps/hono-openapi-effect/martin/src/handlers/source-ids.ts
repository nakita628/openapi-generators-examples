import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const sourceIdsHandler = new Hono()
  .get(
    '/:source_ids',
    describeRoute({
      operationId: 'get_source_info',
      responses: {
        '200': {
          content: { 'application/json': {} },
          description: 'TileJSON 3.0.0 metadata for the requested source(s)',
        },
        '404': { description: 'No matching source' },
      },
      tags: ['crate::srv'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ source_ids: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:source_ids/:z/:x/:y',
    describeRoute({
      operationId: 'get_tile',
      responses: {
        '200': { description: 'Encoded vector or raster tile' },
        '204': { description: 'Source(s) returned an empty tile' },
        '304': { description: 'ETag matched If-None-Match' },
        '404': { description: 'No matching source' },
        '406': { description: 'No supported tile format in Accept header' },
      },
      tags: ['crate::srv'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_ids: Schema.String,
          z: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          x: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          y: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
