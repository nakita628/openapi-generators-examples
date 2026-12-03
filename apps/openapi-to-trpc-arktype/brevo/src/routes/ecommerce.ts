import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConversionSourceMetricsSchema } from '../components'

const t = initTRPC.create()

export const ecommerceRouter = t.router({
  postEcommerceActivate: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEcommerceAttributionMetrics: t.procedure
    .input(
      type({
        'periodFrom?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'periodTo?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'emailCampaignId[]?': 'string[]',
        'smsCampaignId[]?': 'string[]',
        'automationWorkflowEmailId[]?': 'string[]',
        'automationWorkflowSmsId[]?': 'string[]',
      }),
    )
    .output(
      type({
        results: type(ConversionSourceMetricsSchema)
          .array()
          .describe('List of conversion attribution metrics'),
        totals: type({
          averageBasket: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          ordersCount: 'number',
          revenue: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        }).describe('Attribution list aggregated totals'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcommerceAttributionMetricsConversionSourceConversionSourceId: t.procedure
    .input(
      type({
        conversionSource:
          "'email_campaign' | 'sms_campaign' | 'automation_workflow_email' | 'automation_workflow_sms'",
        conversionSourceId: 'string',
      }),
    )
    .output(type(ConversionSourceMetricsSchema).and(type({ newCustomersCount: 'number' })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcommerceAttributionProductsConversionSourceConversionSourceId: t.procedure
    .input(
      type({
        conversionSource:
          "'email_campaign' | 'sms_campaign' | 'automation_workflow_email' | 'automation_workflow_sms'",
        conversionSourceId: 'string',
      }),
    )
    .output(
      type({
        products: type(
          type({
            id: 'string',
            'imageUrl?': 'string',
            'name?': 'string',
            'ordersCount?': 'number.integer',
            'price?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            'revenue?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'sku?': 'string',
            'url?': 'string',
          }),
        )
          .array()
          .describe('List of attributed products'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcommerceConfigDisplayCurrency: t.procedure
    .output(type({ code: type('string').describe('ISO 4217 compliant display currency code') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEcommerceConfigDisplayCurrency: t.procedure
    .input(type({ code: type('string').describe('ISO 4217 compliant display currency code') }))
    .output(type({ code: type('string').describe('ISO 4217 compliant display currency code') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
