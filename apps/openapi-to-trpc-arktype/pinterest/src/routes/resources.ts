import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AdAccountsCountrySchema,
  BookClosedSchema,
  DeliveryMetricsResponseItemsItemsSchema,
  PublicTargetingTypeSchema,
  ReportTypeSchema,
  SingleInterestTargetingOptionSchema,
  TargetingOptionSchema,
} from '../components'

const t = initTRPC.create()

export const resourcesRouter = t.router({
  getResourcesAdAccountCountries: t.procedure
    .output(type({ items: type(AdAccountsCountrySchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesDeliveryMetrics: t.procedure
    .input(type({ 'report_type?': ReportTypeSchema }))
    .output(type({ items: type(DeliveryMetricsResponseItemsItemsSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesLeadFormQuestions: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getResourcesMetricsReadyState: t.procedure
    .input(type({ date: type('string').and(/^\d{4}-\d{2}-\d{2}$/) }))
    .output(BookClosedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesTargetingInterestsInterestId: t.procedure
    .input(
      type({
        interest_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(SingleInterestTargetingOptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesTargetingTargetingType: t.procedure
    .input(
      type({
        targeting_type: PublicTargetingTypeSchema,
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'client_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'oauth_signature?': 'string',
        'timestamp?': type('string').and(/\d+/),
      }),
    )
    .output(type(TargetingOptionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
