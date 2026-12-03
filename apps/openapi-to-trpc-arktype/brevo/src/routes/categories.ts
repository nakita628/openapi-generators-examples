import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetCategoryDetailsSchema } from '../components'

const t = initTRPC.create()

export const categoriesRouter = t.router({
  getCategories: t.procedure
    .input(
      type({
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': "'asc' | 'desc'",
        'ids?': 'string[]',
        'name?': 'string',
        'modifiedSince?': 'string',
        'createdSince?': 'string',
        'isDeleted?': 'string',
      }),
    )
    .output(
      type({
        categories: type(GetCategoryDetailsSchema).array(),
        count: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of categories'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCategories: t.procedure
    .input(
      type({
        'deletedAt?': type('string').describe(
          "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
        ),
        id: type('string').describe('Unique Category ID as saved in the shop\n'),
        'isDeleted?': type('boolean').describe("category deleted from the shop's database"),
        'name?': type('string').describe(
          '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
        ),
        'updateEnabled?': type('boolean').describe(
          'Facilitate to update the existing category in the same request (updateEnabled = true)',
        ),
        'url?': type('string').describe('URL to the category'),
      }),
    )
    .output(
      type({ 'id?': type('string').describe('ID of the category when a new category is created') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCategoriesBatch: t.procedure
    .input(
      type({
        categories: type(
          type({
            'deletedAt?': type('string').describe(
              "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
            ),
            id: type('string').describe('Unique Category ID as saved in the shop\n'),
            'isDeleted?': type('boolean').describe("category deleted from the shop's database"),
            'name?': type('string').describe(
              '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
            ),
            'url?': type('string').describe('URL to the category'),
          }),
        )
          .array()
          .describe('array of categories objects'),
        'updateEnabled?': type('boolean').describe(
          'Facilitate to update the existing categories in the same request (updateEnabled = true)',
        ),
      }),
    )
    .output(
      type({
        'createdCount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of the new created categories'),
        'updatedCount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of the existing categories updated'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesId: t.procedure
    .input(type({ id: 'string' }))
    .output(GetCategoryDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
