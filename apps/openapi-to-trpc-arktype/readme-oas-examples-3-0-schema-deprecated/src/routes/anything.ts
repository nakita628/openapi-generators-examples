import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CategorySchema,
  PetSchema,
  StatusWrapperSchema,
  TagDeprecatedSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const anythingRouter = t.router({
  postAnything: t.procedure
    .input(
      type({
        'filter?': "'active' | 'inactive'",
        'filterLegacy?': "'active' | 'inactive'",
        status: type("'available' | 'pending' | 'sold'").array(),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      }),
    )
    .output(type(PetSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
