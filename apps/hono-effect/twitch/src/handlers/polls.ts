import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { CreatePollBodySchema, EndPollBodySchema } from '../components'

export const pollsHandler = new Hono()
  .get(
    '/polls',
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
  .post('/polls', sValidator('json', Schema.toStandardSchemaV1(CreatePollBodySchema)), (c) => { throw new Error('Not implemented') })
  .patch('/polls', sValidator('json', Schema.toStandardSchemaV1(EndPollBodySchema)), (c) => { throw new Error('Not implemented') })
