import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const rootRouter = t.router({
  getIdApi: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        't?': 'string',
        'q?': 'string',
        'cat?': 'string',
        'imdbid?': 'string',
        'tmdbid?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'extended?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minsize?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxsize?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'rid?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'tvmazeid?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'traktid?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'tvdbid?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'doubanid?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'season?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ep?': 'string',
        'album?': 'string',
        'artist?': 'string',
        'label?': 'string',
        'track?': 'string',
        'year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'genre?': 'string',
        'author?': 'string',
        'title?': 'string',
        'publisher?': 'string',
        'configured?': 'string',
        'source?': 'string',
        'host?': 'string',
        'server?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdDownload: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'link?': 'string',
        'file?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get: t.procedure.input(type({ path: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPath: t.procedure.input(type({ path: type('string').and(/^(?!api\/).*/) })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
