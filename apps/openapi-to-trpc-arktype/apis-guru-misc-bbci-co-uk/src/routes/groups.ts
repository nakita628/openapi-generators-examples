import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IblSchema } from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroupsPopularEpisodes: t.procedure
    .input(
      type({
        rights: "'mobile' | 'tv' | 'web'",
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
        initial_child_count: 'number.integer >= 1 & number.integer <= 4',
        sort: 'string',
        sort_direction: "'asc' | 'desc'",
        availability: "'all' | 'available'",
        'mixin?': "'live' | 'promotions'",
      }),
    )
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsPidEpisodes: t.procedure
    .input(
      type({
        pid: type('string')
          .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
        rights: "'mobile' | 'tv' | 'web'",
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
        initial_child_count: 'number.integer >= 1 & number.integer <= 4',
        sort: 'string',
        sort_direction: "'asc' | 'desc'",
        availability: "'all' | 'available'",
        'mixin?': "'live' | 'promotions'",
      }),
    )
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
