import { type } from 'arktype'

export const CategorySchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
})

export type CategorySchema = typeof CategorySchema.infer

export const TagSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
})

export type TagSchema = typeof TagSchema.infer

export const TagDeprecatedSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
})

export type TagDeprecatedSchema = typeof TagDeprecatedSchema.infer

export const StatusSchema = type("'available' | 'pending' | 'sold'").describe(
  'pet status in the store',
)

export type StatusSchema = typeof StatusSchema.infer

export const StatusWrapperSchema = type({ 'status?': StatusSchema })

export type StatusWrapperSchema = typeof StatusWrapperSchema.infer

export const PetSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'This `requestBody` schema property is marked as deprecated.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schema-object',
    ),
  'category?': CategorySchema,
  'category_alt?': CategorySchema.describe(
    'Though this loads a `$ref` to the `Category` schema, and that contains deprecated properties within itself, this `category_alt` parameter is also deprecated.',
  ),
  name: 'string',
  photoUrls: 'string[]',
  'tags?': type(TagSchema).array(),
  'tags_alt?': type(TagDeprecatedSchema)
    .array()
    .describe(
      'Unlike the `tags` parameter, this is **not** deprecated, but the contents within itself are.',
    ),
  'status?': StatusSchema,
  'polymorphism?': type({
    'oneOf?': type(StatusWrapperSchema)
      .or(StatusWrapperSchema)
      .describe("This is a `oneOf` that's marked as deprecated."),
    'allOf?': type(StatusWrapperSchema)
      .and(StatusWrapperSchema)
      .describe("This is a `allOf` that's marked as deprecated."),
    'anyOf?': type(StatusWrapperSchema)
      .or(StatusWrapperSchema)
      .describe("This is a `anyOf` that's marked as deprecated."),
  }),
})

export type PetSchema = typeof PetSchema.infer
