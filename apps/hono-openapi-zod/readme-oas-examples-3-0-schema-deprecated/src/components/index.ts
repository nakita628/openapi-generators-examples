import * as z from 'zod'

export const CategorySchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ deprecated: true })
      .exactOptional(),
    name: z.string().meta({ deprecated: true }).exactOptional(),
  })
  .meta({ ref: 'Category' })

export type Category = z.infer<typeof CategorySchema>

export const TagSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const TagDeprecatedSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ deprecated: true })
      .exactOptional(),
    name: z.string().meta({ deprecated: true }).exactOptional(),
  })
  .meta({ ref: 'Tag_deprecated' })

export type TagDeprecated = z.infer<typeof TagDeprecatedSchema>

export const StatusSchema = z
  .enum(['available', 'pending', 'sold'])
  .meta({ description: 'pet status in the store', deprecated: true })
  .meta({ ref: 'Status' })

export type Status = z.infer<typeof StatusSchema>

export const StatusWrapperSchema = z
  .object({ status: StatusSchema.exactOptional() })
  .meta({ ref: 'StatusWrapper' })

export type StatusWrapper = z.infer<typeof StatusWrapperSchema>

export const PetSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .default(40n)
      .meta({
        description:
          'This `requestBody` schema property is marked as deprecated.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schema-object',
        examples: [25],
        deprecated: true,
      })
      .exactOptional(),
    category: CategorySchema.exactOptional(),
    category_alt: CategorySchema.meta({
      description:
        'Though this loads a `$ref` to the `Category` schema, and that contains deprecated properties within itself, this `category_alt` parameter is also deprecated.',
      deprecated: true,
    }).exactOptional(),
    name: z.string().meta({ examples: ['doggie'], deprecated: true }),
    photoUrls: z
      .array(z.string().meta({ examples: ['https://example.com/photo.png'], deprecated: true }))
      .meta({ deprecated: true }),
    tags: z.array(TagSchema).meta({ deprecated: true }).exactOptional(),
    tags_alt: z
      .array(TagDeprecatedSchema)
      .meta({
        description:
          'Unlike the `tags` parameter, this is **not** deprecated, but the contents within itself are.',
      })
      .exactOptional(),
    status: StatusSchema.exactOptional(),
    polymorphism: z
      .object({
        oneOf: z
          .xor([StatusWrapperSchema, StatusWrapperSchema])
          .meta({ description: "This is a `oneOf` that's marked as deprecated.", deprecated: true })
          .exactOptional(),
        allOf: z
          .intersection(StatusWrapperSchema, StatusWrapperSchema)
          .meta({ description: "This is a `allOf` that's marked as deprecated.", deprecated: true })
          .exactOptional(),
        anyOf: z
          .union([StatusWrapperSchema, StatusWrapperSchema])
          .meta({ description: "This is a `anyOf` that's marked as deprecated.", deprecated: true })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'Pet' })

export type Pet = z.infer<typeof PetSchema>
