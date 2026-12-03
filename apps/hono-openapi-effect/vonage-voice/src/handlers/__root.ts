import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CreateCallRequestAnswerUrlSchema,
  CreateCallRequestNccoSchema,
  CreateCallResponseSchema,
  GetCallsResponseSchema,
  ConversationUuidSchema,
} from '../components'

export const rootHandler = new Hono()
  .get(
    '/',
    describeRoute({
      description: 'Get details of your calls',
      operationId: 'getCalls',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetCallsResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get details of your calls',
      tags: ['Calls'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Literals([
              'started',
              'ringing',
              'answered',
              'machine',
              'completed',
              'busy',
              'cancelled',
              'failed',
              'rejected',
              'timeout',
              'unanswered',
            ]).annotate({ jsonSchemaExamples: ['started'] }),
          ),
          date_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2016-11-14T07:45:14Z'] }),
          ),
          date_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2016-11-14T07:45:14Z'] }),
          ),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          record_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('asc')),
          ),
          conversation_uuid: Schema.optionalKey(ConversationUuidSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/',
    describeRoute({
      description: 'Create an outbound Call',
      operationId: 'createCall',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateCallResponseSchema)),
            },
          },
          description: 'Created',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Create an outbound call',
      tags: ['Calls'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([CreateCallRequestNccoSchema, CreateCallRequestAnswerUrlSchema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
