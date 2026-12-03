import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { BookSchema, SentenceSchema } from '../components'

export const booksHandler = new Hono()
  .get(
    '/books',
    describeRoute({
      description: '',
      operationId: 'get-books',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(BookSchema)) }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'List all books',
      tags: ['Books'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/books/:id/sentences',
    describeRoute({
      description: '',
      operationId: 'get-sentences-from-book',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(SentenceSchema)) }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Random sentences from a specific book',
      tags: ['Sentences'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
