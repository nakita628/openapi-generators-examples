import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const connectionsHandler = new Hono()
  .get(
    '/connections',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: ['id1,id2,id3'] }),
          ),
          state: Schema.optionalKey(Schema.String),
          state__is_not: Schema.optionalKey(Schema.String),
          mode: Schema.optionalKey(Schema.String),
          mode__is_not: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          metro_area_network: Schema.optionalKey(Schema.String),
          pop: Schema.optionalKey(Schema.String),
          facility: Schema.optionalKey(Schema.String),
          external_ref: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connections/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
