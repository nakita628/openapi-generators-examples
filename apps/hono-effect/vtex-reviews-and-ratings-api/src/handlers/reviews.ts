import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { SaveMultipleReviewsRequestSchema } from '../components'

export const reviewsHandler = new Hono()
  .get(
    '/reviews',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search_term: Schema.String.annotate({ jsonSchemaExamples: ['search_term'] }),
          from: Schema.String.annotate({ jsonSchemaExamples: ['0'] }),
          to: Schema.String.annotate({ jsonSchemaExamples: ['3'] }),
          order_by: Schema.String.annotate({ jsonSchemaExamples: [':asc'] }),
          status: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [true] }),
          product_id: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reviews',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(SaveMultipleReviewsRequestSchema).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reviews',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String.annotate({ description: 'Review ID.' }))
          .pipe(
            Schema.withDecodingDefault(
              Effect.succeed(['1', '2', 'c66d8bc0-787c-11ec-82ac-028dd4526e77']),
            ),
          )
          .annotate({ description: 'Array of reviews IDs.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
