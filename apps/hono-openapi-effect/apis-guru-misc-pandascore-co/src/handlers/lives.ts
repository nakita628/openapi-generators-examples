import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  Error400Response,
  Error401Response,
  Error403Response,
  Error404Response,
  Error422Response,
  LivesResponse,
} from '../components'

export const livesHandler = new Hono().get(
  '/lives',
  describeRoute({
    description:
      'List currently running live matches, available from pandascore with live websocket data.',
    operationId: 'get_lives',
    responses: {
      '200': LivesResponse,
      '400': Error400Response,
      '401': Error401Response,
      '403': Error403Response,
      '404': Error404Response,
      '422': Error422Response,
    },
    summary: 'List lives matches',
    tags: ['Matches', 'Lives'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        page: Schema.Union([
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          Schema.StructWithRest(
            Schema.Struct({
              number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
              size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['number', 'size'].includes(key)),
            ),
          ),
        ]),
        per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
