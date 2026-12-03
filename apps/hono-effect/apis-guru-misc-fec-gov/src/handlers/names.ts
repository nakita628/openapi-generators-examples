import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const namesHandler = new Hono()
  .get(
    '/names/audit_candidates/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('DEMO_KEY'))),
          q: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/audit_committees/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('DEMO_KEY'))),
          q: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/candidates/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('DEMO_KEY'))),
          q: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/committees/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('DEMO_KEY'))),
          q: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
