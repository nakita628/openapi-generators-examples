import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IblSchema } from '../components'

const t = initTRPC.create()

export const categoriesRouter = t.router({
  getCategories: t.procedure
    .input(type({ lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'" }))
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesCategory: t.procedure
    .input(type({ category: 'string', lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'" }))
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesCategoryEpisodes: t.procedure
    .input(
      type({
        category: 'string',
        lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'",
        rights: "'mobile' | 'tv' | 'web'",
        availability: "'all' | 'available'",
        page: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        per_page: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': "'recent' | 'popular'",
      }),
    )
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesCategoryHighlights: t.procedure
    .input(
      type({
        category: 'string',
        lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'",
        rights: "'mobile' | 'tv' | 'web'",
        availability: "'all' | 'available'",
        'mixin?': "'live' | 'promotions'",
      }),
    )
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesCategoryProgrammes: t.procedure
    .input(
      type({
        category: 'string',
        lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'",
        rights: "'mobile' | 'tv' | 'web'",
        availability: "'all' | 'available'",
        page: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        per_page: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
