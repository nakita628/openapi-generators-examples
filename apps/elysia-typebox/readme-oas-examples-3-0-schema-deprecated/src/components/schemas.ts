import { t } from 'elysia'

export const CategorySchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, deprecated: true })),
  name: t.Optional(t.String({ deprecated: true })),
})

export const TagSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
})

export const TagDeprecatedSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, deprecated: true })),
  name: t.Optional(t.String({ deprecated: true })),
})

export const StatusSchema = t.UnionEnum(['available', 'pending', 'sold'], {
  description: 'pet status in the store',
  deprecated: true,
  default: undefined,
})

export const StatusWrapperSchema = t.Object({ status: t.Optional(StatusSchema) })

export const PetSchema = t.Object({
  id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 25,
      description:
        'This `requestBody` schema property is marked as deprecated.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schema-object',
      default: 40,
      deprecated: true,
    }),
  ),
  category: t.Optional(CategorySchema),
  category_alt: t.Optional(CategorySchema),
  name: t.String({ example: 'doggie', deprecated: true }),
  photoUrls: t.Array(t.String({ example: 'https://example.com/photo.png', deprecated: true }), {
    deprecated: true,
  }),
  tags: t.Optional(t.Array(TagSchema, { deprecated: true })),
  tags_alt: t.Optional(
    t.Array(TagDeprecatedSchema, {
      description:
        'Unlike the `tags` parameter, this is **not** deprecated, but the contents within itself are.',
    }),
  ),
  status: t.Optional(StatusSchema),
  polymorphism: t.Optional(
    t.Object({
      oneOf: t.Optional(
        t.Union([StatusWrapperSchema, StatusWrapperSchema], {
          description: "This is a `oneOf` that's marked as deprecated.",
          deprecated: true,
        }),
      ),
      allOf: t.Optional(
        t.Intersect([StatusWrapperSchema, StatusWrapperSchema], {
          description: "This is a `allOf` that's marked as deprecated.",
          deprecated: true,
        }),
      ),
      anyOf: t.Optional(
        t.Union([StatusWrapperSchema, StatusWrapperSchema], {
          description: "This is a `anyOf` that's marked as deprecated.",
          deprecated: true,
        }),
      ),
    }),
  ),
})
