import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeSavingsPlansOfferingRatesResponseSchema,
  SavingsPlanOfferingRateFilterElementSchema,
  SavingsPlanPaymentOptionSchema,
  SavingsPlanProductTypeSchema,
  SavingsPlanRateOperationSchema,
  SavingsPlanRateServiceCodeSchema,
  SavingsPlanRateUsageTypeSchema,
  SavingsPlanTypeSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const DescribeSavingsPlansOfferingRatesRouter = t.router({
  postDescribeSavingsPlansOfferingRates: t.procedure
    .input(
      type({
        'savingsPlanOfferingIds?': type(UUIDSchema).array().describe('The IDs of the offerings.'),
        'savingsPlanPaymentOptions?': type(SavingsPlanPaymentOptionSchema)
          .array()
          .describe('The payment options.'),
        'savingsPlanTypes?': type(SavingsPlanTypeSchema).array().describe('The plan types.'),
        'products?': type(SavingsPlanProductTypeSchema).array().describe('The AWS products.'),
        'serviceCodes?': type(SavingsPlanRateServiceCodeSchema).array().describe('The services.'),
        'usageTypes?': type(SavingsPlanRateUsageTypeSchema)
          .array()
          .describe('The usage details of the line item in the billing report.'),
        'operations?': type(SavingsPlanRateOperationSchema)
          .array()
          .describe('The specific AWS operation for the line item in the billing report.'),
        'filters?': type(SavingsPlanOfferingRateFilterElementSchema)
          .array()
          .describe('The filters.'),
        'nextToken?': type('string')
          .and(/^[A-Za-z0-9\/=\+]+$/)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('The token for the next page of results.'),
        'maxResults?': type('number.integer >= 0 & number.integer <= 1000').describe(
          'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
        ),
      }),
    )
    .output(DescribeSavingsPlansOfferingRatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
