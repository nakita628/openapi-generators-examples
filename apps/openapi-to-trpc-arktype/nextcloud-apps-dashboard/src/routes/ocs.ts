import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OCSMetaSchema, WidgetItemSchema, WidgetItemsSchema, WidgetSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsDashboardApiV1WidgetItems: t.procedure
    .input(
      type({
        'sinceIds?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 30n || ctx.mustBe('at most 30')),
        'widgets[]?': 'string[]',
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ '[string]': type(WidgetItemSchema).array() }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsDashboardApiV2WidgetItems: t.procedure
    .input(
      type({
        'sinceIds?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 30n || ctx.mustBe('at most 30')),
        'widgets[]?': 'string[]',
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': WidgetItemsSchema }) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsDashboardApiV1Widgets: t.procedure
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': WidgetSchema }) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsDashboardApiV3Layout: t.procedure
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ layout: 'string[]' }) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsDashboardApiV3Layout: t.procedure
    .input(type({ layout: type('string[]').describe('The new layout') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ layout: 'string[]' }) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsDashboardApiV3Statuses: t.procedure
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ statuses: 'string[]' }) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsDashboardApiV3Statuses: t.procedure
    .input(type({ statuses: type('string[]').describe('The new statuses') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ statuses: 'string[]' }) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
