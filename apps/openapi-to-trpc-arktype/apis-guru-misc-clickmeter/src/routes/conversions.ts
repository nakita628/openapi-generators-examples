import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApiCoreDtoAggregatedAggregatedResultSchema,
  ApiCoreDtoClickStreamHitListPageSchema,
  ApiCoreDtoConversionsConversionSchema,
  ApiCoreRequestsPatchBodySchema,
  ApiCoreResponsesCountResponceSchema,
  ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ApiCoreResponsesEntityUriSystemInt64Schema,
} from '../components'

const t = initTRPC.create()

export const conversionsRouter = t.router({
  getConversions: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'status?': "'deleted' | 'active'",
        'textSearch?': 'string',
        'createdAfter?': 'string',
        'createdBefore?': 'string',
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversions: t.procedure
    .input(ApiCoreDtoConversionsConversionSchema)
    .output(ApiCoreResponsesEntityUriSystemInt64Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversionsAggregatedList: t.procedure
    .input(
      type({
        timeFrame:
          "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
        'fromDay?': 'string',
        'toDay?': 'string',
        'status?': "'deleted' | 'active'",
        'groupBy?': "'week' | 'month'",
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversionsCount: t.procedure
    .input(
      type({
        'status?': "'deleted' | 'active'",
        'textSearch?': 'string',
        'createdAfter?': 'string',
        'createdBefore?': 'string',
      }),
    )
    .output(ApiCoreResponsesCountResponceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversionsConversionId: t.procedure
    .input(
      type({
        conversionId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ApiCoreDtoConversionsConversionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversionsConversionId: t.procedure
    .input(
      type({
        conversionId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'code?': 'string',
        'creationDate?': type('string').describe(' (A date in "YmdHis" format)'),
        'deleted?': 'boolean',
        'description?': 'string',
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': 'string',
        'protocol?': "'Http' | 'Https'",
        'value?': 'number',
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversionsConversionId: t.procedure
    .input(
      type({
        conversionId: type('bigint | number.integer')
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
  getConversionsConversionIdAggregated: t.procedure
    .input(
      type({
        conversionId: type('bigint | number.integer')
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
        'tag?': 'string',
        'favourite?': 'boolean',
        'hourly?': 'boolean',
      }),
    )
    .output(ApiCoreDtoAggregatedAggregatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversionsConversionIdAggregatedList: t.procedure
    .input(
      type({
        conversionId: type('bigint | number.integer')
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
  getConversionsConversionIdDatapoints: t.procedure
    .input(
      type({
        conversionId: type('bigint | number.integer')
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
        'createdAfter?': 'string',
        'createdBefore?': 'string',
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversionsConversionIdDatapointsBatchPatch: t.procedure
    .input(
      type({
        conversionId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'PatchRequests?': type(ApiCoreRequestsPatchBodySchema).array(),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversionsConversionIdDatapointsCount: t.procedure
    .input(
      type({
        conversionId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'type?': 'string',
        'status?': 'string',
        'tags?': 'string',
        'textSearch?': 'string',
        'createdAfter?': 'string',
        'createdBefore?': 'string',
      }),
    )
    .output(ApiCoreResponsesCountResponceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversionsConversionIdDatapointsPatch: t.procedure
    .input(
      type({
        conversionId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'Action?': 'string',
        'Id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'ReplaceId?': type('bigint | number.integer')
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
  getConversionsConversionIdHits: t.procedure
    .input(
      type({
        conversionId: type('bigint | number.integer')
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
  putConversionsConversionIdNotes: t.procedure
    .input(
      type({
        conversionId: type('bigint | number.integer')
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
