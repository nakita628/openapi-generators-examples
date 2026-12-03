import * as v from 'valibot'

export const CategorySchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ deprecated: true }),
      ),
      name: v.pipe(v.string(), v.metadata({ deprecated: true })),
    }),
  ),
  v.metadata({ ref: 'Category' }),
)

export type Category = v.InferOutput<typeof CategorySchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
    }),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagDeprecatedSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ deprecated: true }),
      ),
      name: v.pipe(v.string(), v.metadata({ deprecated: true })),
    }),
  ),
  v.metadata({ ref: 'Tag_deprecated' }),
)

export type TagDeprecated = v.InferOutput<typeof TagDeprecatedSchema>

export const StatusSchema = v.pipe(
  v.pipe(
    v.picklist(['available', 'pending', 'sold']),
    v.description('pet status in the store'),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'Status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const StatusWrapperSchema = v.pipe(
  v.partial(v.object({ status: StatusSchema })),
  v.metadata({ ref: 'StatusWrapper' }),
)

export type StatusWrapper = v.InferOutput<typeof StatusWrapperSchema>

export const PetSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        40n,
      ),
      v.description(
        'This `requestBody` schema property is marked as deprecated.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schema-object',
      ),
      v.metadata({ examples: [25], deprecated: true }),
    ),
    category: v.optional(CategorySchema),
    category_alt: v.optional(
      v.pipe(
        CategorySchema,
        v.description(
          'Though this loads a `$ref` to the `Category` schema, and that contains deprecated properties within itself, this `category_alt` parameter is also deprecated.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    name: v.pipe(v.string(), v.metadata({ examples: ['doggie'], deprecated: true })),
    photoUrls: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.metadata({ examples: ['https://example.com/photo.png'], deprecated: true }),
        ),
      ),
      v.metadata({ deprecated: true }),
    ),
    tags: v.optional(v.pipe(v.array(TagSchema), v.metadata({ deprecated: true }))),
    tags_alt: v.optional(
      v.pipe(
        v.array(TagDeprecatedSchema),
        v.description(
          'Unlike the `tags` parameter, this is **not** deprecated, but the contents within itself are.',
        ),
      ),
    ),
    status: v.optional(StatusSchema),
    polymorphism: v.optional(
      v.partial(
        v.object({
          oneOf: v.pipe(
            v.union([StatusWrapperSchema, StatusWrapperSchema]),
            v.description("This is a `oneOf` that's marked as deprecated."),
            v.metadata({ deprecated: true }),
          ),
          allOf: v.pipe(
            v.intersect([StatusWrapperSchema, StatusWrapperSchema]),
            v.description("This is a `allOf` that's marked as deprecated."),
            v.metadata({ deprecated: true }),
          ),
          anyOf: v.pipe(
            v.union([StatusWrapperSchema, StatusWrapperSchema]),
            v.description("This is a `anyOf` that's marked as deprecated."),
            v.metadata({ deprecated: true }),
          ),
        }),
      ),
    ),
  }),
  v.metadata({ ref: 'Pet' }),
)

export type Pet = v.InferOutput<typeof PetSchema>
