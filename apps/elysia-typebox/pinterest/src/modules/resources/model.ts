import { t, type UnwrapSchema } from 'elysia'
import {
  AdAccountsCountrySchema,
  DeliveryMetricsResponseItemsItemsSchema,
  TargetingOptionSchema,
} from '../../components/schemas'

export const ResourcesModel = {
  adAccountCountriesGetResponse200: t.Object({ items: t.Array(AdAccountsCountrySchema) }),
  deliveryMetricsGetQuery: t.Object({
    report_type: t.Optional(t.UnionEnum(['SYNC', 'ASYNC'], { default: undefined })),
  }),
  deliveryMetricsGetResponse200: t.Object({
    items: t.Array(DeliveryMetricsResponseItemsItemsSchema),
  }),
  metricsReadyStateGetQuery: t.Object({ date: t.String({ pattern: '^\\d{4}-\\d{2}-\\d{2}$' }) }),
  interestTargetingOptionsGetParams: t.Object({
    interest_id: t.String({ pattern: '^\\d+$', maxLength: 18 }),
  }),
  targetingOptionsGetParams: t.Object({
    targeting_type: t.UnionEnum(
      [
        'APPTYPE',
        'GENDER',
        'LOCALE',
        'AGE_BUCKET',
        'LOCATION',
        'GEO',
        'INTEREST',
        'KEYWORD',
        'AUDIENCE_INCLUDE',
        'AUDIENCE_EXCLUDE',
      ],
      {
        example: 'APPTYPE',
        description: 'Public ad targeting type with external names',
        default: undefined,
      },
    ),
  }),
  targetingOptionsGetQuery: t.Object({
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
    client_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
    oauth_signature: t.Optional(t.String()),
    timestamp: t.Optional(t.String({ pattern: '\\d+' })),
  }),
  targetingOptionsGetResponse200: t.Array(TargetingOptionSchema),
} as const

export type ResourcesModel = {
  [k in keyof typeof ResourcesModel]: UnwrapSchema<(typeof ResourcesModel)[k]>
}
