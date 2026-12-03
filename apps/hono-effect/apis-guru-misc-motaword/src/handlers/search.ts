import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const searchHandler = new Hono()
  .get(
    '/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          'include[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['projects', 'documents', 'strings']))),
            ),
          ),
          page: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(1n))),
          per_page: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/search/documents/reindex', (c) => { throw new Error('Not implemented') })
  .get(
    '/search/documents/reindex/status',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ async_request_key: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
