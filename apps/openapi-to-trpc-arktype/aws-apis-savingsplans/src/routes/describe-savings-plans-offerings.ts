import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CurrencyCodeSchema,
  DescribeSavingsPlansOfferingsResponseSchema,
  SavingsPlanDescriptionSchema,
  SavingsPlanOfferingFilterElementSchema,
  SavingsPlanOperationSchema,
  SavingsPlanPaymentOptionSchema,
  SavingsPlanServiceCodeSchema,
  SavingsPlanTypeSchema,
  SavingsPlanUsageTypeSchema,
  SavingsPlansDurationSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const DescribeSavingsPlansOfferingsRouter = t.router({
  postDescribeSavingsPlansOfferings: t.procedure
    .input(
      type({
        'offeringIds?': type(UUIDSchema).array().describe('The IDs of the offerings.'),
        'paymentOptions?': type(SavingsPlanPaymentOptionSchema)
          .array()
          .describe('The payment options.'),
        'productType?': type("'EC2' | 'Fargate' | 'Lambda' | 'SageMaker'").describe(
          'The product type.',
        ),
        'planTypes?': type(SavingsPlanTypeSchema).array().describe('The plan type.'),
        'durations?': type(SavingsPlansDurationSchema)
          .array()
          .describe('The durations, in seconds.'),
        'currencies?': type(CurrencyCodeSchema).array().describe('The currencies.'),
        'descriptions?': type(SavingsPlanDescriptionSchema).array().describe('The descriptions.'),
        'serviceCodes?': type(SavingsPlanServiceCodeSchema).array().describe('The services.'),
        'usageTypes?': type(SavingsPlanUsageTypeSchema)
          .array()
          .describe('The usage details of the line item in the billing report.'),
        'operations?': type(SavingsPlanOperationSchema)
          .array()
          .describe('The specific AWS operation for the line item in the billing report.'),
        'filters?': type(SavingsPlanOfferingFilterElementSchema).array().describe('The filters.'),
        'nextToken?': type('string')
          .and(/^[A-Za-z0-9\/=\+]+$/)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('The token for the next page of results.'),
        'maxResults?': type('number.integer >= 0 & number.integer <= 1000').describe(
          'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
        ),
      }),
    )
    .output(DescribeSavingsPlansOfferingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
