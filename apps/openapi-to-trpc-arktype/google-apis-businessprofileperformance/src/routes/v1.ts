import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FetchMultiDailyMetricsTimeSeriesResponseSchema,
  GetDailyMetricsTimeSeriesResponseSchema,
  ListSearchKeywordImpressionsMonthlyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1LocationFetchMultiDailyMetricsTimeSeries: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        location: 'string',
        'dailyMetrics?': type(
          "'DAILY_METRIC_UNKNOWN' | 'BUSINESS_IMPRESSIONS_DESKTOP_MAPS' | 'BUSINESS_IMPRESSIONS_DESKTOP_SEARCH' | 'BUSINESS_IMPRESSIONS_MOBILE_MAPS' | 'BUSINESS_IMPRESSIONS_MOBILE_SEARCH' | 'BUSINESS_CONVERSATIONS' | 'BUSINESS_DIRECTION_REQUESTS' | 'CALL_CLICKS' | 'WEBSITE_CLICKS' | 'BUSINESS_BOOKINGS' | 'BUSINESS_FOOD_ORDERS' | 'BUSINESS_FOOD_MENU_CLICKS'",
        ).array(),
        'dailyRange.endDate.day?': 'number.integer',
        'dailyRange.endDate.month?': 'number.integer',
        'dailyRange.endDate.year?': 'number.integer',
        'dailyRange.startDate.day?': 'number.integer',
        'dailyRange.startDate.month?': 'number.integer',
        'dailyRange.startDate.year?': 'number.integer',
      }),
    )
    .output(FetchMultiDailyMetricsTimeSeriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameGetDailyMetricsTimeSeries: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'dailyMetric?':
          "'DAILY_METRIC_UNKNOWN' | 'BUSINESS_IMPRESSIONS_DESKTOP_MAPS' | 'BUSINESS_IMPRESSIONS_DESKTOP_SEARCH' | 'BUSINESS_IMPRESSIONS_MOBILE_MAPS' | 'BUSINESS_IMPRESSIONS_MOBILE_SEARCH' | 'BUSINESS_CONVERSATIONS' | 'BUSINESS_DIRECTION_REQUESTS' | 'CALL_CLICKS' | 'WEBSITE_CLICKS' | 'BUSINESS_BOOKINGS' | 'BUSINESS_FOOD_ORDERS' | 'BUSINESS_FOOD_MENU_CLICKS'",
        'dailyRange.endDate.day?': 'number.integer',
        'dailyRange.endDate.month?': 'number.integer',
        'dailyRange.endDate.year?': 'number.integer',
        'dailyRange.startDate.day?': 'number.integer',
        'dailyRange.startDate.month?': 'number.integer',
        'dailyRange.startDate.year?': 'number.integer',
        'dailySubEntityType.dayOfWeek?':
          "'DAY_OF_WEEK_UNSPECIFIED' | 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY'",
        'dailySubEntityType.timeOfDay.hours?': 'number.integer',
        'dailySubEntityType.timeOfDay.minutes?': 'number.integer',
        'dailySubEntityType.timeOfDay.nanos?': 'number.integer',
        'dailySubEntityType.timeOfDay.seconds?': 'number.integer',
      }),
    )
    .output(GetDailyMetricsTimeSeriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentSearchkeywordsImpressionsMonthly: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'monthlyRange.endMonth.day?': 'number.integer',
        'monthlyRange.endMonth.month?': 'number.integer',
        'monthlyRange.endMonth.year?': 'number.integer',
        'monthlyRange.startMonth.day?': 'number.integer',
        'monthlyRange.startMonth.month?': 'number.integer',
        'monthlyRange.startMonth.year?': 'number.integer',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListSearchKeywordImpressionsMonthlyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
