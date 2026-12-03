import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { CreatePredictionBodySchema, EndPredictionBodySchema } from '../components'

export const predictionsHandler = new Hono()
  .get(
    '/predictions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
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
            ),
          ),
          first: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/predictions',
    sValidator('json', Schema.toStandardSchemaV1(CreatePredictionBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/predictions',
    sValidator('json', Schema.toStandardSchemaV1(EndPredictionBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
