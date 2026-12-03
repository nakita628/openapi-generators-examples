import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeTimeSeriesResponseSchema, ListTimeSeriesResponseSchema } from '../components'

const t = initTRPC.create()

export const timeseriesRouter = t.router({
  postTimeseriesAssociateAliasAssetIdPropertyId: t.procedure
    .input(
      type({
        alias: type('string')
          .and(/[^\u0000-\u001F\u007F]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        assetId: type('string')
          .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        propertyId: type('string')
          .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        'clientToken?': type('string')
          .and(/\S{36,64}/)
          .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimeseriesDelete: t.procedure
    .input(
      type({
        'alias?': type('string')
          .and(/[^\u0000-\u001F\u007F]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        'assetId?': type('string')
          .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        'propertyId?': type('string')
          .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        'clientToken?': type('string')
          .and(/\S{36,64}/)
          .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimeseriesDescribe: t.procedure
    .input(
      type({
        'alias?': type('string')
          .and(/[^\u0000-\u001F\u007F]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        'assetId?': type('string')
          .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        'propertyId?': type('string')
          .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      }),
    )
    .output(DescribeTimeSeriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimeseriesDisassociateAliasAssetIdPropertyId: t.procedure
    .input(
      type({
        alias: type('string')
          .and(/[^\u0000-\u001F\u007F]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        assetId: type('string')
          .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        propertyId: type('string')
          .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        'clientToken?': type('string')
          .and(/\S{36,64}/)
          .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimeseries: t.procedure
    .input(
      type({
        'nextToken?': type('string')
          .and(/[A-Za-z0-9+\/=]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
        'maxResults?': 'number.integer >= 1 & number.integer <= 250',
        'assetId?': type('string')
          .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        'aliasPrefix?': type('string')
          .and(/[^\u0000-\u001F\u007F]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        'timeSeriesType?': "'ASSOCIATED' | 'DISASSOCIATED'",
      }),
    )
    .output(ListTimeSeriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
