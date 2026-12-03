import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BlogArticleListSchema } from '../components'

const t = initTRPC.create()

export const blogsRouter = t.router({
  getBlogs: t.procedure
    .input(
      type({
        'locale?': 'string',
        'fallback?': 'boolean',
        'page?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'per_page?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(BlogArticleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
