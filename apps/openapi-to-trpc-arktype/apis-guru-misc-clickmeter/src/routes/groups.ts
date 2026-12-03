import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApiCoreDtoAggregatedAggregatedResultSchema,
  ApiCoreDtoAggregatedAggregatedSummaryResultSchema,
  ApiCoreDtoClickStreamHitListPageSchema,
  ApiCoreDtoDatapointsTrackingLinkSpecificsSchema,
  ApiCoreDtoDatapointsTrackingPixelSpecificsSchema,
  ApiCoreDtoGroupsGroupSchema,
  ApiCoreDtoTagsTagSchema,
  ApiCoreResponsesCountResponceSchema,
  ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ApiCoreResponsesEntityUriSystemInt64Schema,
} from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroups: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'status?': "'deleted' | 'active'",
        'tags?': 'string',
        'textSearch?': 'string',
        'createdAfter?': 'string',
        'createdBefore?': 'string',
        'write?': 'boolean',
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroups: t.procedure
    .input(ApiCoreDtoGroupsGroupSchema)
    .output(ApiCoreResponsesEntityUriSystemInt64Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsAggregated: t.procedure
    .input(
      type({
        timeFrame:
          "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
        'fromDay?': 'string',
        'toDay?': 'string',
        'hourly?': 'boolean',
        'status?': "'deleted' | 'active'",
        'tag?': 'string',
        'favourite?': 'boolean',
      }),
    )
    .output(ApiCoreDtoAggregatedAggregatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsAggregatedList: t.procedure
    .input(
      type({
        timeFrame:
          "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
        'fromDay?': 'string',
        'toDay?': 'string',
        'status?': 'string',
        'tag?': 'string',
        'favourite?': 'boolean',
        'groupBy?': "'deleted' | 'active'",
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsCount: t.procedure
    .input(
      type({
        'status?': "'deleted' | 'active'",
        'tags?': 'string',
        'textSearch?': 'string',
        'createdAfter?': 'string',
        'createdBefore?': 'string',
        'write?': 'boolean',
      }),
    )
    .output(ApiCoreResponsesCountResponceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ApiCoreDtoGroupsGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'creationDate?': type('string').describe(' (A date in "YmdHis" format)'),
        'deleted?': 'boolean',
        'isPublic?': 'boolean',
        'name?': 'string',
        'notes?': 'string',
        'preferred?': 'boolean',
        'redirectOnly?': 'boolean',
        'tags?': type(ApiCoreDtoTagsTagSchema).array(),
        'writePermited?': 'boolean',
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsIdAggregated: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timeFrame:
          "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
        'fromDay?': 'string',
        'toDay?': 'string',
        'hourly?': 'boolean',
      }),
    )
    .output(ApiCoreDtoAggregatedAggregatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsIdAggregatedList: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timeFrame:
          "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
        'fromDay?': 'string',
        'toDay?': 'string',
        'groupBy?': "'week' | 'month'",
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsIdAggregatedSummary: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timeFrame:
          "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
        'type?': "'tp' | 'tl'",
        'fromDay?': 'string',
        'toDay?': 'string',
        'status?': "'deleted' | 'active'",
        'tag?': 'string',
        'favourite?': 'boolean',
        'sortBy?': 'string',
        'sortDirection?': "'asc' | 'desc'",
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'textSearch?': 'string',
      }),
    )
    .output(ApiCoreDtoAggregatedAggregatedSummaryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsIdDatapoints: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'type?': "'tp' | 'tl'",
        'status?': "'deleted' | 'active' | 'paused' | 'spam'",
        'tags?': 'string',
        'textSearch?': 'string',
        'onlyFavorites?': 'boolean',
        'sortBy?': 'string',
        'sortDirection?': "'asc' | 'desc'",
        'createdAfter?': 'string',
        'createdBefore?': 'string',
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsIdDatapoints: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'creationDate?': type('string').describe(' (A date in "YmdHis" format)'),
        'encodeIp?': 'boolean',
        'fifthConversionId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fifthConversionName?': 'string',
        'firstConversionId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'firstConversionName?': 'string',
        'fourthConversionId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fourthConversionName?': 'string',
        'groupId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'groupName?': 'string',
        'isPublic?': 'boolean',
        'isSecured?': 'boolean',
        'lightTracking?': 'boolean',
        'name?': 'string',
        'notes?': 'string',
        'preferred?': 'boolean',
        'redirectOnly?': 'boolean',
        'secondConversionId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'secondConversionName?': 'string',
        'status?': "'Active' | 'Paused' | 'Abuse' | 'Deleted'",
        'tags?': type(ApiCoreDtoTagsTagSchema).array(),
        'thirdConversionId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'thirdConversionName?': 'string',
        'title?': 'string',
        'trackingCode?': 'string',
        'type?': "'TrackingLink' | 'TrackingPixel'",
        'typeTL?': ApiCoreDtoDatapointsTrackingLinkSpecificsSchema,
        'typeTP?': ApiCoreDtoDatapointsTrackingPixelSpecificsSchema,
        'writePermited?': 'boolean',
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsIdDatapointsCount: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'type?': "'tp' | 'tl'",
        'status?': "'deleted' | 'active' | 'paused' | 'spam'",
        'tags?': 'string',
        'textSearch?': 'string',
        'onlyFavorites?': 'boolean',
        'createdAfter?': 'string',
        'createdBefore?': 'string',
      }),
    )
    .output(ApiCoreResponsesCountResponceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsIdFavourite: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsIdHits: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timeframe:
          "'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'custom'",
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'string',
        'fromDay?': 'string',
        'toDay?': 'string',
        'filter?': "'spiders' | 'uniques' | 'nonuniques' | 'conversions'",
      }),
    )
    .output(ApiCoreDtoClickStreamHitListPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsIdNotes: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'Text?': 'string',
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
