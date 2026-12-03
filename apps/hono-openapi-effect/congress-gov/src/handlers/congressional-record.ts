import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { CongressionalRecordSchema } from '../components'

export const congressionalRecordHandler = new Hono().get(
  '/congressional-record',
  describeRoute({
    operationId: 'getCongressionalRecords',
    tags: ['congressional-record'],
    summary: 'Returns a list of congressional record issues sorted by most recent.',
    description: 'Returns a list of congressional record issues sorted by most recent.',
    responses: {
      '200': {
        description: 'Successful operation',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CongressionalRecordSchema)),
          },
          'application/xml': {
            schema: resolver(Schema.toStandardSchemaV1(CongressionalRecordSchema)),
          },
        },
      },
      '400': { description: 'Invalid status value' },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        format: Schema.Literals(['xml', 'json']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('xml')),
        ),
        offset: Schema.optionalKey(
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
        limit: Schema.optionalKey(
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
        y: Schema.optionalKey(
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
        m: Schema.optionalKey(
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
        d: Schema.optionalKey(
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
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
