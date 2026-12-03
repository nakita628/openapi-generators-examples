import { Type, type Static } from 'typebox'

export const CategorySchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ deprecated: true })),
    name: Type.Optional(Type.String({ deprecated: true })),
  },
  { ref: 'Category' },
)

export type Category = Static<typeof CategorySchema>

export const TagSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), name: Type.Optional(Type.String()) },
  { ref: 'Tag' },
)

export type Tag = Static<typeof TagSchema>

export const TagDeprecatedSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ deprecated: true })),
    name: Type.Optional(Type.String({ deprecated: true })),
  },
  { ref: 'Tag_deprecated' },
)

export type TagDeprecated = Static<typeof TagDeprecatedSchema>

export const StatusSchema = Type.Union(
  [Type.Literal('available'), Type.Literal('pending'), Type.Literal('sold')],
  { ref: 'Status', description: 'pet status in the store', deprecated: true },
)

export type Status = Static<typeof StatusSchema>

export const StatusWrapperSchema = Type.Object(
  { status: Type.Optional(StatusSchema) },
  { ref: 'StatusWrapper' },
)

export type StatusWrapper = Static<typeof StatusWrapperSchema>

export const PetSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description:
          'This `requestBody` schema property is marked as deprecated.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schema-object',
        examples: [25],
        deprecated: true,
        default: 40,
      }),
    ),
    category: Type.Optional(CategorySchema),
    category_alt: Type.Optional(CategorySchema),
    name: Type.String({ examples: ['doggie'], deprecated: true }),
    photoUrls: Type.Array(
      Type.String({ examples: ['https://example.com/photo.png'], deprecated: true }),
      { deprecated: true },
    ),
    tags: Type.Optional(Type.Array(TagSchema, { deprecated: true })),
    tags_alt: Type.Optional(
      Type.Array(TagDeprecatedSchema, {
        description:
          'Unlike the `tags` parameter, this is **not** deprecated, but the contents within itself are.',
      }),
    ),
    status: Type.Optional(StatusSchema),
    polymorphism: Type.Optional(
      Type.Object({
        oneOf: Type.Optional(
          Type.Union([StatusWrapperSchema, StatusWrapperSchema], {
            description: "This is a `oneOf` that's marked as deprecated.",
            deprecated: true,
          }),
        ),
        allOf: Type.Optional(
          Type.Intersect([StatusWrapperSchema, StatusWrapperSchema], {
            description: "This is a `allOf` that's marked as deprecated.",
            deprecated: true,
          }),
        ),
        anyOf: Type.Optional(
          Type.Union([StatusWrapperSchema, StatusWrapperSchema], {
            description: "This is a `anyOf` that's marked as deprecated.",
            deprecated: true,
          }),
        ),
      }),
    ),
  },
  { ref: 'Pet' },
)

export type Pet = Static<typeof PetSchema>
