import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AggregateTypeSchema,
  BatchGetAssetPropertyAggregatesEntrySchema,
  BatchGetAssetPropertyAggregatesResponseSchema,
  BatchGetAssetPropertyValueEntrySchema,
  BatchGetAssetPropertyValueHistoryEntrySchema,
  BatchGetAssetPropertyValueHistoryResponseSchema,
  BatchGetAssetPropertyValueResponseSchema,
  BatchPutAssetPropertyValueResponseSchema,
  GetAssetPropertyAggregatesResponseSchema,
  GetAssetPropertyValueHistoryResponseSchema,
  GetAssetPropertyValueResponseSchema,
  GetInterpolatedAssetPropertyValuesResponseSchema,
  PutAssetPropertyValueEntrySchema,
  QualitySchema,
} from '../components'

const t = initTRPC.create()

export const propertiesRouter = t.router({
  postPropertiesBatchAggregates: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        entries: type(BatchGetAssetPropertyAggregatesEntrySchema)
          .array()
          .describe(
            'The list of asset property aggregate entries for the batch get request. You can specify up to 16 entries per request.',
          ),
      }),
    )
    .output(BatchGetAssetPropertyAggregatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPropertiesBatchLatest: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        entries: type(BatchGetAssetPropertyValueEntrySchema)
          .array()
          .describe(
            'The list of asset property value entries for the batch get request. You can specify up to 128 entries per request.',
          ),
      }),
    )
    .output(BatchGetAssetPropertyValueResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPropertiesBatchHistory: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        entries: type(BatchGetAssetPropertyValueHistoryEntrySchema)
          .array()
          .describe(
            'The list of asset property historical value entries for the batch get request. You can specify up to 16 entries per request.',
          ),
      }),
    )
    .output(BatchGetAssetPropertyValueHistoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProperties: t.procedure
    .input(
      type({
        entries: type(PutAssetPropertyValueEntrySchema)
          .array()
          .describe(
            'The list of asset property value entries for the batch put request. You can specify up to 10 entries per request.',
          ),
      }),
    )
    .output(BatchPutAssetPropertyValueResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertiesAggregatesAggregateTypesResolutionStartDateEndDate: t.procedure
    .input(
      type({
        'assetId?': type('string')
          .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        'propertyId?': type('string')
          .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        'propertyAlias?': type('string')
          .and(/[^\u0000-\u001F\u007F]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        aggregateTypes: type(type(AggregateTypeSchema).array()).and(type('unknown[] >= 1')),
        resolution: type('string')
          .and(/1m|1h|1d/)
          .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters')),
        'qualities?': type(type(QualitySchema).array()).and(type('unknown[] == 1')),
        startDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        endDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'timeOrdering?': "'ASCENDING' | 'DESCENDING'",
        'nextToken?': type('string')
          .and(/[A-Za-z0-9+\/=]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
        'maxResults?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(GetAssetPropertyAggregatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertiesLatest: t.procedure
    .input(
      type({
        'assetId?': type('string')
          .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        'propertyId?': type('string')
          .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        'propertyAlias?': type('string')
          .and(/[^\u0000-\u001F\u007F]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      }),
    )
    .output(GetAssetPropertyValueResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertiesHistory: t.procedure
    .input(
      type({
        'assetId?': type('string')
          .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        'propertyId?': type('string')
          .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        'propertyAlias?': type('string')
          .and(/[^\u0000-\u001F\u007F]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'qualities?': type(type(QualitySchema).array()).and(type('unknown[] == 1')),
        'timeOrdering?': "'ASCENDING' | 'DESCENDING'",
        'nextToken?': type('string')
          .and(/[A-Za-z0-9+\/=]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
        'maxResults?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(GetAssetPropertyValueHistoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPropertiesInterpolatedStartTimeInSecondsEndTimeInSecondsQualityIntervalInSecondsType:
    t.procedure
      .input(
        type({
          'assetId?': type('string')
            .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
            .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
          'propertyId?': type('string')
            .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
            .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
          'propertyAlias?': type('string')
            .and(/[^\u0000-\u001F\u007F]+/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
            ),
          startTimeInSeconds: 'number.integer >= 1 & number.integer <= 9223372036854774',
          'startTimeOffsetInNanos?': 'number.integer >= 0 & number.integer <= 999999999',
          endTimeInSeconds: 'number.integer >= 1 & number.integer <= 9223372036854774',
          'endTimeOffsetInNanos?': 'number.integer >= 0 & number.integer <= 999999999',
          quality: "'GOOD' | 'BAD' | 'UNCERTAIN'",
          intervalInSeconds: 'number.integer >= 1 & number.integer <= 320000000',
          'nextToken?': type('string')
            .and(/[A-Za-z0-9+\/=]+/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
            ),
          'maxResults?': 'number.integer >= 1',
          type: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
          'intervalWindowInSeconds?': 'number.integer >= 1 & number.integer <= 320000000',
        }),
      )
      .output(GetInterpolatedAssetPropertyValuesResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
