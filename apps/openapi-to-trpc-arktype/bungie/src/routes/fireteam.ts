import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FireteamFireteamResponseSchema,
  SearchResultOfFireteamResponseSchema,
  SearchResultOfFireteamSummarySchema,
} from '../components'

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
    .output(
      type({
        'Response?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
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
    .output(
      type({
        'Response?': SearchResultOfFireteamSummarySchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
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
    .output(
      type({
        'Response?': SearchResultOfFireteamSummarySchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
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
    .output(
      type({
        'Response?': SearchResultOfFireteamResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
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
    .output(
      type({
        'Response?': FireteamFireteamResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
