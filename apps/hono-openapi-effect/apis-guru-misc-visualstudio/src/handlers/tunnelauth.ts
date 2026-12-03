import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const tunnelauthHandler = new Hono()
  .get(
    '/tunnelauth',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Authentication'] }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          cluster: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          port: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          pb: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tunnelauth',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['Authentication'] }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          op: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
          cluster: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          port: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
