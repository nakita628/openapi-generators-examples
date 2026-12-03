import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AvailabilityRequestSchema,
  AvailabilityRequestsSchema,
  ErrorSchema,
  AvailabilityResultsResponse,
} from '../components'

export const waybackHandler = new Hono()
  .get(
    '/wayback/v1/available',
    describeRoute({
      responses: {
        '200': AvailabilityResultsResponse,
        default: {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String,
          timestamp: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          timeout: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(5))),
          closest: Schema.Literals(['either', 'before', 'after']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('either')),
          ),
          status_code: Schema.optionalKey(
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
              .pipe(
                Schema.decodeTo(
                  Schema.Literals([
                    200, 201, 202, 203, 204, 205, 206, 300, 301, 302, 303, 304, 305, 306, 307, 308,
                    400, 401, 402, 403, 404, 405, 406, 407, 408, 409, 410, 411, 412, 413, 414, 415,
                    416, 417, 418, 421, 426, 428, 429, 431, 500, 501, 502, 503, 504, 505, 506, 507,
                    511,
                  ]),
                ),
              ),
          ),
          tag: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wayback/v1/available',
    describeRoute({
      responses: {
        '200': AvailabilityResultsResponse,
        default: {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String,
          timestamp: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          timeout: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(5))),
          closest: Schema.Literals(['either', 'before', 'after']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('either')),
          ),
          status_code: Schema.optionalKey(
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
              .pipe(
                Schema.decodeTo(
                  Schema.Literals([
                    200, 201, 202, 203, 204, 205, 206, 300, 301, 302, 303, 304, 305, 306, 307, 308,
                    400, 401, 402, 403, 404, 405, 406, 407, 408, 409, 410, 411, 412, 413, 414, 415,
                    416, 417, 418, 421, 426, 428, 429, 431, 500, 501, 502, 503, 504, 505, 506, 507,
                    511,
                  ]),
                ),
              ),
          ),
          tag: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AvailabilityRequestsSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(AvailabilityRequestSchema)),
        ).annotate({
          jsonSchemaExamples: [
            [
              { tag: '0', timestamp: '2016-04-07T19:39:18Z', url: 'http://www.entish.org' },
              { tag: '1', url: 'http://www.cnn.com/' },
              {
                tag: '2',
                timestamp: '2016-04-07T19:39:18Z',
                url: 'http://www.youcantfindthis.cat',
              },
            ],
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
