import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ErrorModelSchema, NitroSchema } from '../components'

export const peopleHandler = new Hono().get(
  '/people',
  describeRoute({
    description:
      'The People feed allows you to search for the people and groups that contribute to programmes. This is the starting point for cast and crew credits, as well as finding contributors using external IDs (such as Wikipedia URLs)',
    operationId: 'listPeople',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(NitroSchema)) },
          'application/xml': { schema: resolver(Schema.toStandardSchemaV1(NitroSchema)) },
        },
        description: 'Nitro response',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
        },
        description: 'Unexpected error',
      },
    },
    summary: 'Find the people behind and in programmes: cast, crew, guests and more',
    tags: ['feeds'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        authority: Schema.optionalKey(Schema.String),
        has_external_id: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.Literals(['true', 'false']))),
          ),
        ),
        id: Schema.optionalKey(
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
        id_type: Schema.optionalKey(Schema.String),
        page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        partner_id: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(
                  Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                  Schema.makeFilter((input) => [...input].length >= 8, {
                    expected: 'a string of at least 8 characters',
                  }),
                ),
              ),
            ),
          ),
        ),
        partner_pid: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ).pipe(Schema.withDecodingDefaultType(Effect.succeed('s0000001'))),
            ),
          ),
        ),
        pid: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(
                  Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                  Schema.makeFilter((input) => [...input].length >= 8, {
                    expected: 'a string of at least 8 characters',
                  }),
                ),
              ),
            ),
          ),
        ),
        programme: Schema.optionalKey(Schema.String),
        q: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
