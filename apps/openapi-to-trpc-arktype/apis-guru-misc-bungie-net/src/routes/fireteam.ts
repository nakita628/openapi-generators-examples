import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const FireteamRouter = t.router({
  getFireteamClanGroupIdActiveCount: t.procedure
    .input(
      type({
        groupId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFireteamClanGroupIdAvailablePlatformActivityTypeDateRangeSlotFilterPublicOnlyPage: t.procedure
    .input(
      type({
        activityType: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        dateRange: 'number.integer',
        'excludeImmediate?': 'boolean',
        groupId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'langFilter?': 'string',
        page: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        platform: 'number.integer',
        publicOnly: 'number.integer',
        slotFilter: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFireteamClanGroupIdMyPlatformIncludeClosedPage: t.procedure
    .input(
      type({
        'groupFilter?': 'boolean',
        groupId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        includeClosed: 'boolean',
        'langFilter?': 'string',
        page: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        platform: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFireteamClanGroupIdSummaryFireteamId: t.procedure
    .input(
      type({
        fireteamId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        groupId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFireteamSearchAvailablePlatformActivityTypeDateRangeSlotFilterPage: t.procedure
    .input(
      type({
        activityType: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        dateRange: 'number.integer',
        'excludeImmediate?': 'boolean',
        'langFilter?': 'string',
        page: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        platform: 'number.integer',
        slotFilter: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
