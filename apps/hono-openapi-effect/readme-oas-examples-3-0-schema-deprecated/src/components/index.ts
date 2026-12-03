import { Effect, Schema, SchemaTransformation } from 'effect'

export const CategorySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaDeprecated: true }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
}).annotate({ identifier: 'Category' })

export type Category = Schema.Schema.Type<typeof CategorySchema>

export const TagSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Tag' })

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const TagDeprecatedSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaDeprecated: true }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
}).annotate({ identifier: 'Tag_deprecated' })

export type TagDeprecated = Schema.Schema.Type<typeof TagDeprecatedSchema>

export const StatusSchema = Schema.Literals(['available', 'pending', 'sold'])
  .annotate({ description: 'pet status in the store', jsonSchemaDeprecated: true })
  .annotate({ identifier: 'Status' })

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const StatusWrapperSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
}).annotate({ identifier: 'StatusWrapper' })

export type StatusWrapper = Schema.Schema.Type<typeof StatusWrapperSchema>

export const PetSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(40n)))
    .annotate({
      description:
        'This `requestBody` schema property is marked as deprecated.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schema-object',
      jsonSchemaExamples: [25],
      jsonSchemaDeprecated: true,
    }),
  category: Schema.optionalKey(CategorySchema),
  category_alt: Schema.optionalKey(
    CategorySchema.annotate({
      description:
        'Though this loads a `$ref` to the `Category` schema, and that contains deprecated properties within itself, this `category_alt` parameter is also deprecated.',
      jsonSchemaDeprecated: true,
    }),
  ),
  name: Schema.String.annotate({ jsonSchemaExamples: ['doggie'], jsonSchemaDeprecated: true }),
  photoUrls: Schema.Array(
    Schema.String.annotate({
      jsonSchemaExamples: ['https://example.com/photo.png'],
      jsonSchemaDeprecated: true,
    }),
  ).annotate({ jsonSchemaDeprecated: true }),
  tags: Schema.optionalKey(Schema.Array(TagSchema).annotate({ jsonSchemaDeprecated: true })),
  tags_alt: Schema.optionalKey(
    Schema.Array(TagDeprecatedSchema).annotate({
      description:
        'Unlike the `tags` parameter, this is **not** deprecated, but the contents within itself are.',
    }),
  ),
  status: Schema.optionalKey(StatusSchema),
  polymorphism: Schema.optionalKey(
    Schema.Struct({
      oneOf: Schema.optionalKey(
        Schema.Union([StatusWrapperSchema, StatusWrapperSchema]).annotate({
          description: "This is a `oneOf` that's marked as deprecated.",
          jsonSchemaDeprecated: true,
        }),
      ),
      allOf: Schema.optionalKey(
        (() => {
          const M0 = StatusWrapperSchema
          const M1 = StatusWrapperSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })().annotate({
          description: "This is a `allOf` that's marked as deprecated.",
          jsonSchemaDeprecated: true,
        }),
      ),
      anyOf: Schema.optionalKey(
        Schema.Union([StatusWrapperSchema, StatusWrapperSchema]).annotate({
          description: "This is a `anyOf` that's marked as deprecated.",
          jsonSchemaDeprecated: true,
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'Pet' })

export type Pet = Schema.Schema.Type<typeof PetSchema>
