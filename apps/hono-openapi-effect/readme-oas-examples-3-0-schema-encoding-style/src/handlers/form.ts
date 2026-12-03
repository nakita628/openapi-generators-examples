import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const formHandler = new Hono().put(
  '/form/primitive',
  describeRoute({
    operationId: 'encoding_form',
    summary: 'Form style serialization',
    description: 'Form style serialization',
    responses: { '200': { description: 'OK' } },
  }),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        primitive: Schema.optionalKey(Schema.String),
        array: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        object: Schema.optionalKey(
          Schema.Struct({
            foo: Schema.optionalKey(Schema.String),
            bar: Schema.optionalKey(Schema.String),
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
