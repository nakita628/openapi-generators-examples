import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { IncidentModifiedAtSchema, VideogameSlugSchema } from '../components'

export const deletionsHandler = new Hono().get(
  '/deletions',
  sValidator(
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
        type: Schema.optionalKey(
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
                Schema.Literals(['league', 'match', 'player', 'serie', 'team', 'tournament']),
              ).check(Schema.isMinLength(1)),
            ),
          ),
        ),
        since: Schema.optionalKey(IncidentModifiedAtSchema),
        videogame: Schema.optionalKey(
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
                Schema.Union([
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
                    .pipe(Schema.decodeTo(Schema.Literals([1, 3, 4, 14, 20, 22, 23, 24, 25, 26])))
                    .annotate({ description: 'A videogame ID' }),
                  VideogameSlugSchema,
                ]).annotate({ description: 'A videogame ID or slug' }),
              ).check(Schema.isMinLength(1)),
            ),
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
