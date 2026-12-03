import { t, type UnwrapSchema } from 'elysia'
import {
  SavingsPlanOfferingRateFilterElementSchema,
  SavingsPlanPaymentOptionSchema,
  SavingsPlanProductTypeSchema,
  SavingsPlanRateOperationSchema,
  SavingsPlanRateServiceCodeSchema,
  SavingsPlanRateUsageTypeSchema,
  SavingsPlanTypeSchema,
  UUIDSchema,
} from '../../components/schemas'

export const DescribesavingsplansofferingratesModel = {
  DescribeSavingsPlansOfferingRatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeSavingsPlansOfferingRatesBody: t.Object({
    savingsPlanOfferingIds: t.Optional(
      t.Array(UUIDSchema, { description: 'The IDs of the offerings.' }),
    ),
    savingsPlanPaymentOptions: t.Optional(
      t.Array(SavingsPlanPaymentOptionSchema, { description: 'The payment options.' }),
    ),
    savingsPlanTypes: t.Optional(
      t.Array(SavingsPlanTypeSchema, { description: 'The plan types.' }),
    ),
    products: t.Optional(
      t.Array(SavingsPlanProductTypeSchema, { description: 'The AWS products.' }),
    ),
    serviceCodes: t.Optional(
      t.Array(SavingsPlanRateServiceCodeSchema, { description: 'The services.' }),
    ),
    usageTypes: t.Optional(
      t.Array(SavingsPlanRateUsageTypeSchema, {
        description: 'The usage details of the line item in the billing report.',
      }),
    ),
    operations: t.Optional(
      t.Array(SavingsPlanRateOperationSchema, {
        description: 'The specific AWS operation for the line item in the billing report.',
      }),
    ),
    filters: t.Optional(
      t.Array(SavingsPlanOfferingRateFilterElementSchema, { description: 'The filters.' }),
    ),
    nextToken: t.Optional(
      t.String({
        pattern: '^[A-Za-z0-9/=\\+]+$',
        maxLength: 1024,
        description: 'The token for the next page of results.',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 1000,
        description:
          'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
      }),
    ),
  }),
} as const

export type DescribesavingsplansofferingratesModel = {
  [k in keyof typeof DescribesavingsplansofferingratesModel]: UnwrapSchema<
    (typeof DescribesavingsplansofferingratesModel)[k]
  >
}
