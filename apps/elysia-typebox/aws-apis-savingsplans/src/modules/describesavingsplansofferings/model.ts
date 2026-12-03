import { t, type UnwrapSchema } from 'elysia'
import {
  CurrencyCodeSchema,
  SavingsPlanDescriptionSchema,
  SavingsPlanOfferingFilterElementSchema,
  SavingsPlanOperationSchema,
  SavingsPlanPaymentOptionSchema,
  SavingsPlanServiceCodeSchema,
  SavingsPlanTypeSchema,
  SavingsPlanUsageTypeSchema,
  SavingsPlansDurationSchema,
  UUIDSchema,
} from '../../components/schemas'

export const DescribesavingsplansofferingsModel = {
  DescribeSavingsPlansOfferingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeSavingsPlansOfferingsBody: t.Object({
    offeringIds: t.Optional(t.Array(UUIDSchema, { description: 'The IDs of the offerings.' })),
    paymentOptions: t.Optional(
      t.Array(SavingsPlanPaymentOptionSchema, { description: 'The payment options.' }),
    ),
    productType: t.Optional(
      t.UnionEnum(['EC2', 'Fargate', 'Lambda', 'SageMaker'], {
        description: 'The product type.',
        default: undefined,
      }),
    ),
    planTypes: t.Optional(t.Array(SavingsPlanTypeSchema, { description: 'The plan type.' })),
    durations: t.Optional(
      t.Array(SavingsPlansDurationSchema, { description: 'The durations, in seconds.' }),
    ),
    currencies: t.Optional(t.Array(CurrencyCodeSchema, { description: 'The currencies.' })),
    descriptions: t.Optional(
      t.Array(SavingsPlanDescriptionSchema, { description: 'The descriptions.' }),
    ),
    serviceCodes: t.Optional(
      t.Array(SavingsPlanServiceCodeSchema, { description: 'The services.' }),
    ),
    usageTypes: t.Optional(
      t.Array(SavingsPlanUsageTypeSchema, {
        description: 'The usage details of the line item in the billing report.',
      }),
    ),
    operations: t.Optional(
      t.Array(SavingsPlanOperationSchema, {
        description: 'The specific AWS operation for the line item in the billing report.',
      }),
    ),
    filters: t.Optional(
      t.Array(SavingsPlanOfferingFilterElementSchema, { description: 'The filters.' }),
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

export type DescribesavingsplansofferingsModel = {
  [k in keyof typeof DescribesavingsplansofferingsModel]: UnwrapSchema<
    (typeof DescribesavingsplansofferingsModel)[k]
  >
}
