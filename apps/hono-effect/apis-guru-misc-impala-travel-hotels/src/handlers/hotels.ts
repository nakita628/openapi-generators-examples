import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const hotelsHandler = new Hono()
  .get(
    '/hotels',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.Struct({})),
          starRating: Schema.optionalKey(Schema.Struct({})),
          country: Schema.optionalKey(Schema.Struct({})),
          start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2021-05-20'] })),
          end: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2021-05-22'] })),
          latitude: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isGreaterThanOrEqualTo(-90), Schema.isLessThanOrEqualTo(90))
              .annotate({ jsonSchemaExamples: [58.386186] }),
          ),
          longitude: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isGreaterThanOrEqualTo(-180), Schema.isLessThanOrEqualTo(180))
              .annotate({ jsonSchemaExamples: [-9.952549] }),
          ),
          radius: Schema.optionalKey(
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
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
              .annotate({ jsonSchemaExamples: [25000] }),
          ),
          hotelIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['8a39290a-bcd0-461e-92c6-38e71a06d2f7'],
                  }),
                ),
              ),
            ).annotate({
              jsonSchemaExamples: [
                ['0e25533a-2db2-4894-9db1-4c1ff92d798c,77c272b6-18e6-4036-b9c3-7fc5454e3f6a'],
              ],
            }),
          ),
          created: Schema.optionalKey(Schema.Struct({})),
          updated: Schema.optionalKey(Schema.Struct({})),
          size: Schema.String.check(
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
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(300))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))
            .annotate({ jsonSchemaExamples: [40] }),
          offset: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [25] }),
          sortBy: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('createdAt:desc')),
          ).annotate({ jsonSchemaExamples: ['name:asc,distance_m:desc'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hotels/:hotelId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ hotelId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2021-05-20'] })),
          end: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2021-05-22'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hotels/:hotelId/rate-plans',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ hotelId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          updatedAt: Schema.optionalKey(Schema.Struct({})),
          size: Schema.String.check(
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
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(300))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))
            .annotate({ jsonSchemaExamples: [40] }),
          offset: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [25] }),
          start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2022-05-12'] })),
          end: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2022-05-12'] })),
          roomId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['6d3a255d-3b22-48a4-8076-3ae3d0ade3d7'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hotels/:hotelId/rate-plans/:ratePlanId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hotelId: Schema.String.check(Schema.isUUID()),
          ratePlanId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          updatedAt: Schema.optionalKey(Schema.Struct({})),
          size: Schema.String.check(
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
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(300))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))
            .annotate({ jsonSchemaExamples: [40] }),
          offset: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [25] }),
          start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2022-05-12'] })),
          end: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2022-05-12'] })),
          roomTypeId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['6d3a255d-3b22-48a4-8076-3ae3d0ade3d7'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
